"""Run once from Cloud Shell as the project owner. No private data is printed."""
import sys
from google.auth import default
from google.auth.transport.requests import AuthorizedSession
from pathlib import Path
import re
project = 'rise-gym-tracker'
api = 'https://firebaserules.googleapis.com/v1/projects/'+project
db = 'https://firestore.googleapis.com/v1/projects/'+project+'/databases/(default)/documents/'
s = AuthorizedSession(default(scopes=['https://www.googleapis.com/auth/cloud-platform'])[0])
def read(url, **params):
    response = s.get(url, params=params, timeout=30)
    response.raise_for_status()
    return response.json()
if sys.argv[1] == 'check':
    provider=read('https://identitytoolkit.googleapis.com/admin/v2/projects/'+project+'/defaultSupportedIdpConfigs/google.com',fields='enabled')
    if not provider.get('enabled'):
        sys.exit('Google sign-in must be enabled in Firebase Authentication')
    release = read(api+'/releases/cloud.firestore')
    code = read('https://firebaserules.googleapis.com/v1/'+release['rulesetName'])['source']['files']
    if len(code)!=1 or code[0]['content'].strip() != Path(sys.argv[2]).read_text().strip():
        sys.exit('Live rules differ. Review before deploying.')
    print('Live rules match prior version')
    sys.exit()
assert sys.argv[1] == 'setup'
email = sys.argv[2]
if not re.fullmatch(r'[a-z0-9.]+@gmail.com',email):
    sys.exit('Invalid owner')
def create(path,fields):
    result = s.patch(db+path,params={'currentDocument.exists':'false'},json={'fields':fields},timeout=30)
    if result.status_code in (409,400) and result.json()['error']['status'] in ('ALREADY_EXISTS','FAILED_PRECONDITION'):
        if path=='config/admin' and read(db+path)['fields']!=fields:
            sys.exit('Different owner already configured')
        return 0
    result.raise_for_status()
    return 1
create('config/admin',{'email':{'stringValue':email}})
count = 0
params = {'maxResults':500,'fields':'nextPageToken,users(localId,email,emailVerified)'}
while True:
    result=read('https://identitytoolkit.googleapis.com/v1/projects/'+project+'/accounts:batchGet',**params)
    for u in result.get('users',[]):
        uid=u['localId']
        if not u.get('email') or not re.fullmatch(r'[A-Za-z0-9_-]{1,128}',uid):
            continue
        vault=s.get(db+'users/'+uid,params={'mask.fieldPaths':'revision'},timeout=30)
        if vault.status_code==404:
            continue
        vault.raise_for_status()
        count+=create('directory/'+uid,{'email':{'stringValue':u['email']},'verified':{'booleanValue':u.get('emailVerified',False)}})
    if not result.get('nextPageToken'):
        break
    params['nextPageToken']=result['nextPageToken']
print('Owner configured. Existing ASCND accounts added:',count)
