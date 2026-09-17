import{logDebug as r}from"../../log.js";export const LOOM_GRAPHQL_QUERIES={GetVideoSSR:`
    query GetVideoSSR($videoId: ID!, $password: String) {
      getVideo(id: $videoId, password: $password) {
        __typename
        ... on PrivateVideo {
          id
          status
          message
          __typename
        }
        ... on VideoPasswordMissingOrIncorrect {
          id
          message
          __typename
        }
        ... on RegularUserVideo {
          id
          __typename
          createdAt
          description
          download_enabled
          folder_id
          is_protected
          needs_password
          owner {
            display_name
            __typename
          }
          privacy
          s3_id
          name
          video_properties {
            duration
            height
            width
          }
        }
      }
    }
`},LOOM_APOLLO_VERSION="743c46d";export async function callLoomGraphqlApi({operations:o,videoId:l,password:i}){r("🔍 callLoomGraphqlApi called with:",{operations:o,videoId:l,password:i?"***":null});const n=o.map(e=>({operationName:e,variables:{videoId:l,password:i},query:LOOM_GRAPHQL_QUERIES[e]})),t=n.length===1?n[0]:n,c=JSON.stringify(t);r("📤 GraphQL request body:",c);try{r("🌐 Making fetch request to Loom GraphQL...");const e=await fetch("https://www.loom.com/graphql",{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json","User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",Referer:"https://www.loom.com/",Origin:"https://www.loom.com","x-loom-request-source":`loom_web_${LOOM_APOLLO_VERSION}`,"apollographql-client-name":"web","apollographql-client-version":LOOM_APOLLO_VERSION},body:c});if(r("📥 GraphQL response status:",e.status,e.statusText),!e.ok){let s=null;try{s=await e.text()}catch{s=null}throw s&&console.error("❌ GraphQL error response body:",s),new Error(`GraphQL request failed: ${e.status} ${e.statusText}${s?` - ${s}`:""}`)}const a=await e.json();return r("✅ GraphQL response data:",a),a}catch(e){throw console.error("❌ GraphQL request error:",e),e}}export async function callLoomUrlApi({endpoint:o,videoId:l,password:i,uuidv4:n}){r("🔍 callLoomUrlApi called with:",{endpoint:o,videoId:l,password:i?"***":null});try{const t={anonID:n?n():null,deviceID:null,force_original:!1,password:i};r(`📤 ${o} request body:`,t);const c=`https://www.loom.com/api/campaigns/sessions/${l}/${o}`;r(`🌐 Making request to: ${c}`);const e=await fetch(c,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json","User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",Referer:"https://www.loom.com/",Origin:"https://www.loom.com"},body:JSON.stringify(t)});if(r(`📥 ${o} response status:`,e.status,e.statusText),e.status===204)return r(`✅ ${o} returned no content, as expected.`),null;if(!e.ok){const s=await e.text();throw o==="transcoded-url"?console.warn(`⚠️ ${o} error response body:`,s):console.error(`❌ ${o} error response body:`,s),new Error(`${o} request failed: ${e.status} ${e.statusText}`)}const a=await e.json();return r(`✅ ${o} response:`,a),a.url?a.url:(console.warn(`⚠️ ${o} response missing URL field:`,a),null)}catch(t){throw console.error(`❌ ${o} request error:`,t),t}}
