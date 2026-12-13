import type { Metadata } from "next";
import { basePath, siteUrl } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Matt Hosseini, Full-Stack Engineer",
  description: "Senior full-stack engineer. React, Next.js, Node.js. English and German site.",
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${siteUrl}/en/`,
    languages: { en: `${siteUrl}/en/`, de: `${siteUrl}/de/`, "x-default": `${siteUrl}/en/` },
  },
};

// Pick the language from the visitor's location without sending data anywhere:
// a manual choice wins, then the device time zone (DACH zones mean German),
// then the browser language list. Runs before paint so there is no flash.
const pickLanguage = `(function(){try{
var b=${JSON.stringify(basePath)};
var saved=localStorage.getItem("lang");
var lang=saved==="de"||saved==="en"?saved:null;
if(!lang){
  var tz=(Intl.DateTimeFormat().resolvedOptions().timeZone||"");
  var dach=["Europe/Berlin","Europe/Vienna","Europe/Zurich","Europe/Busingen","Europe/Vaduz"];
  if(dach.indexOf(tz)>-1){lang="de";}
  else{
    var langs=navigator.languages||[navigator.language||""];
    lang="en";
    for(var i=0;i<langs.length;i++){var l=(langs[i]||"").toLowerCase();if(l.indexOf("de")===0){lang="de";break;}if(l.indexOf("en")===0){break;}}
  }
}
location.replace(b+"/"+lang+"/"+location.hash);
}catch(e){location.replace(${JSON.stringify(basePath)}+"/en/");}})();`;

export default function LanguageGate() {
  return (
    <main className="gate">
      <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${basePath}/en/`} />
      </noscript>
      <p className="gate__name">Matt Hosseini</p>
      <p className="gate__choose">
        <a href={`${basePath}/en/`} hrefLang="en" lang="en">
          English
        </a>
        <a href={`${basePath}/de/`} hrefLang="de" lang="de">
          Deutsch
        </a>
      </p>
    </main>
  );
}
