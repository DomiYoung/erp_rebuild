/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-09-22 11:10:42
 * @LastEditors: etong
 * @LastEditTime: 2020-10-05 17:05:37
 */
const apiModules = require.context('./module/', true, /\.js$/);
const api = {};

apiModules.keys().forEach( key => {
    const apiName = key.split('/').pop().replace(/\.\w+$/,'');
    api[apiName] = apiModules(key);
})
export  default api ;
