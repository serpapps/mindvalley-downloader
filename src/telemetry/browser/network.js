import{installFetchRelay as r}from"../shared/fetch-relay.js";export function installBrowserNetworkRelay(e={}){r({source:e.source||"browser",send:e.send,logSuccess:e.logSuccess})}
