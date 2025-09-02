const environments = {
  'dev.shjinjia': {
      identityServerBase: 'http://gatedev.shjinjia.com.cn/',
      client_secret: 'secret',
      client_id: 'js_oak_vue',
      sso_url: 'http://ssodev.shjinjia.com.cn:11111',
      webUrl: 'http://srrdev.shjinjia.com.cn:9529'
  },
  'test.shjinjia': {
      identityServerBase: 'https://gatetest.shjinjia.com.cn/',
      client_secret: '57908038-e12c-4f2d-8b4c-6f580cca71b6',
      client_id: 'js_oak_vue',
      sso_url: 'https://ssotest.shjinjia.com.cn:11112',
      webUrl: 'https://oaktest.shjinjia.com.cn:10112'
  },
  'uat.shjinjia': {
      identityServerBase: 'https://gateuat.shjinjia.com.cn/',
      client_secret: 'ef70aaf3e5bd4985a823ff4545fdd16a',
      client_id: 'js_oak_vue_uat',
      sso_url: 'https://ssouat.shjinjia.com.cn',
      webUrl: 'https://oakuat.shjinjia.com.cn'
  },
  'oak.shjinjia': {
      identityServerBase: 'https://gate.shjinjia.com.cn/',
      client_secret: 'e6483a5940f045bea8df198fe82504c8',
      client_id: 'js_oak_vue',
      sso_url: 'https://sso.shjinjia.com.cn',
      webUrl: 'https://oak.shjinjia.com.cn'
  }
};

function getConfig(originUrl) {
  for (let env in environments) {
      if (originUrl.includes(env)) {
          return environments[env];
      }
  }
  return null;
}
const originUrl = window.location.origin;
const { identityServerBase, client_secret, client_id, sso_url, webUrl } = getConfig(originUrl) || {};

export let config = {
  authority: identityServerBase,
  client_id: client_id,
  client_secret: client_secret || 'secret',
  redirect_uri: `${webUrl}/callback.html`,
  post_logout_redirect_uri: `${sso_url}/logout`,
  scope: 'api openid profile offline_access',
  response_type: 'code'
};
