import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Bio | Shay Farias" },
    { name: "description", content: "Atendimento, cursos de sobrancelhas e assessoria com Shay Farias." },
    { property: "og:title", content: "Bio | Shay Farias" },
    { property: "og:description", content: "Atendimento, cursos de sobrancelhas e assessoria com Shay Farias." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  staticData: { importedDocument: { html: { "lang": "pt-BR", "style": { "--sbw": "0px" } as import("react").CSSProperties }, body: {  } } },
  component: Index,
});

function Index() {
  const [activeModal, setActiveModal] = useState<"terms" | "privacy" | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDivElement | null>(null);
  const closeModal = () => { setActiveModal(null); trigger.current?.focus(); };
  useEffect(() => {
    if (!activeModal) return;
    const panel = dialog.current;
    panel?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActiveModal(null); trigger.current?.focus(); }
      if (event.key === "Tab" && panel) {
        const controls = [...panel.querySelectorAll<HTMLElement>('a[href], button')];
        const first = controls[0]; const last = controls.at(-1);
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeModal]);
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="root">
        <a className="no-underline invisible" aria-hidden="true" id="page-1" />
        <ImportedSection />
      </div>
      <div className="bg-black flex relative" lang="en">
        <div className="footer-container flex-row flex-wrap grow"><button className={"footer-pill footer-pill-secondary items-center border-current rounded-[1000px] border-none flex flex-row text-[calc(12px_*_var(--rfso,var(--bfso,1)))] not-italic font-semibold justify-center py-[4px] px-[8px] no-underline whitespace-nowrap [border-image:none] [border-width:medium] [transition:background-color_0.2s] [&:hover]:cursor-pointer"} id="report_button" type="button" aria-expanded={activeModal === "terms"} onClick={(event) => { trigger.current = event.currentTarget; setActiveModal("terms"); }}>
            Terms &amp; Support
          </button><button className={"footer-pill footer-pill-secondary items-center border-current rounded-[1000px] border-none flex flex-row text-[calc(12px_*_var(--rfso,var(--bfso,1)))] not-italic font-semibold justify-center py-[4px] px-[8px] no-underline whitespace-nowrap [border-image:none] [border-width:medium] [transition:background-color_0.2s] [&:hover]:cursor-pointer"} id="privacy_policy_button" type="button" aria-expanded={activeModal === "privacy"} onClick={(event) => { trigger.current = event.currentTarget; setActiveModal("privacy"); }}>
            Privacy Policy
          </button><a className={"footer-pill footer-pill-primary items-center appearance-none border-current rounded-[1000px] border-none flex flex-row text-[calc(12px_*_var(--rfso,var(--bfso,1)))] not-italic font-semibold justify-center ml-auto py-[4px] px-[8px] relative no-underline whitespace-nowrap z-1 [border-image:none] [border-width:medium] [transition:background-color_0.2s] [&:hover]:cursor-pointer"} aria-label="Designed with Canva" href="https://www.canva.com/" target="_blank">{"\n      "}<div className="footer-pill-primary-background rounded-[1000px] overflow-hidden -z-1"><svg className="left-0 absolute right-0 top-1/2 w-full [@media(prefers-reduced-motion)]:hidden" viewBox="20 20 55 55" xmlns="http://www.w3.org/2000/svg">{"\n          "}<defs><radialGradient id="cyanSpotLarge" cx="0.5" cy="0.5" r="0.5" fx="0.8" fy="0.8" spreadMethod="pad"><stop offset="0%" stopColor="rgb(0, 196, 204)" stopOpacity="1" /><stop offset="100%" stopColor="rgb(0, 196, 204)" stopOpacity="0" /></radialGradient><radialGradient id="cyanSpot" cx="0.5" cy="0.5" r="0.5" fx="0.2" fy="0.2" spreadMethod="pad"><stop offset="0%" stopColor="rgb(0, 196, 204)" stopOpacity="0.75" /><stop offset="100%" stopColor="rgb(0, 196, 204)" stopOpacity="0" /></radialGradient><radialGradient id="purpleSpotLarge" cx="0.5" cy="0.5" r="0.5" fx="0.8" fy="0.8" spreadMethod="pad"><stop offset="0%" stopColor="rgb(125, 42, 232)" stopOpacity="1" /><stop offset="100%" stopColor="rgb(125, 42, 232)" stopOpacity="0" /></radialGradient><radialGradient id="purpleSpot" cx="0.5" cy="0.5" r="0.5" fx="0.2" fy="0.2" spreadMethod="pad"><stop offset="0%" stopColor="rgb(125, 42, 232)" stopOpacity="0.85" /><stop offset="100%" stopColor="rgb(125, 42, 232)" stopOpacity="0" /></radialGradient></defs>{"\n          "}{"\n          "}<rect x="0" y="0" width="100" height="100" fill="rgb(62.5, 119, 218)" />{"\n          "}<g className="animation-container"><g transform="rotate(25)"><g transform="rotate(0) scale(2) translate(-40, -40)"><rect x="0" y="0" width="100" height="100" fill="url(#cyanSpotLarge)" /></g><g transform="rotate(180) scale(2) translate(-40, -40)"><rect x="0" y="0" width="100" height="100" fill="url(#cyanSpotLarge)" /></g><g transform="rotate(90) scale(1.5) translate(-25, -25)"><rect x="0" y="0" width="100" height="100" fill="url(#purpleSpotLarge)" /></g><g transform="rotate(270) scale(1.5) translate(-25, -25)"><rect x="0" y="0" width="100" height="100" fill="url(#purpleSpotLarge)" /></g><g transform="rotate(0) translate(-10, -10)"><rect x="0" y="0" width="66" height="66" fill="url(#purpleSpot" /></g><g transform="rotate(180) translate(-10, -10)"><rect x="0" y="0" width="66" height="66" fill="url(#purpleSpot" /></g><g transform="rotate(90) scale(1.2) translate(-10, -10)"><rect x="0" y="0" width="66" height="66" fill="url(#cyanSpot)" /></g><g transform="rotate(270) scale(1.2) translate(-10, -10)"><rect x="0" y="0" width="66" height="66" fill="url(#cyanSpot)" /></g></g></g>{"\n        "}</svg></div>
            Designed with 
            <span className="inline-block h-[15px] ml-[5px]">{"\n        "}<svg className="h-full" viewBox="0 0 80 30" fill="none" xmlns="http://www.w3.org/2000/svg">{"\n          "}<path d="M79.444 18.096c-.136 0-.26.088-.324.272-.82 2.34-1.928 3.732-2.84 3.732-.524 0-.736-.584-.736-1.5 0-2.292 1.372-7.152 2.064-9.368.08-.268.132-.508.132-.712 0-.644-.352-.96-1.224-.96-.94 0-1.952.368-2.936 2.092-.34-1.52-1.368-2.184-2.804-2.184-1.66 0-3.264 1.068-4.584 2.8-1.32 1.732-2.872 2.3-4.04 2.02.84-2.056 1.152-3.592 1.152-4.732 0-1.788-.884-2.868-2.312-2.868-2.172 0-3.424 2.072-3.424 4.252 0 1.684.764 3.416 2.444 4.256-1.408 3.184-3.464 6.064-4.244 6.064-1.008 0-1.304-4.932-1.248-8.46.036-2.024.204-2.128.204-2.74 0-.352-.228-.592-1.144-.592-2.136 0-2.796 1.808-2.896 3.884a10.233 10.233 0 01-.368 2.332c-.892 3.184-2.732 5.6-3.932 5.6-.556 0-.708-.556-.708-1.284 0-2.292 1.284-5.156 1.284-7.6 0-1.796-.788-2.932-2.272-2.932-1.748 0-4.06 2.08-6.248 5.976.72-2.984 1.016-5.872-1.116-5.872A2.886 2.886 0 0036 9.916a.752.752 0 00-.432.728c.204 3.176-2.56 11.312-5.18 11.312-.476 0-.708-.516-.708-1.348 0-2.296 1.368-7.144 2.056-9.364.088-.288.136-.536.136-.752 0-.608-.376-.92-1.228-.92-.936 0-1.952.356-2.932 2.08-.344-1.52-1.372-2.184-2.808-2.184-2.356 0-4.988 2.492-6.144 5.74-1.548 4.336-4.668 8.524-8.868 8.524-3.812 0-5.824-3.172-5.824-8.184C4.068 8.312 9.38 2.4 13.32 2.4c1.884 0 2.784 1.2 2.784 3.04 0 2.228-1.244 3.264-1.244 4.112 0 .26.216.516.644.516 1.712 0 3.728-2.012 3.728-4.756S17.004.56 13.064.56C6.552.56 0 7.112 0 15.508c0 6.68 3.296 10.708 8.996 10.708 3.888 0 7.284-3.024 9.116-6.552.208 2.924 1.536 4.452 3.56 4.452 1.8 0 3.256-1.072 4.368-2.956.428 1.972 1.564 2.936 3.04 2.936 1.692 0 3.108-1.072 4.456-3.064-.02 1.564.336 3.036 1.692 3.036.64 0 1.404-.148 1.54-.708 1.428-5.904 4.956-10.724 6.036-10.724.32 0 .408.308.408.672 0 1.604-1.132 4.892-1.132 6.992 0 2.268.964 3.768 2.956 3.768 2.208 0 4.452-2.704 5.948-6.656.468 3.692 1.48 6.672 3.064 6.672 1.944 0 5.396-4.092 7.488-8.424.82.104 2.052.076 3.236-.76-.504 1.276-.8 2.672-.8 4.068 0 4.02 1.92 5.148 3.572 5.148 1.796 0 3.252-1.072 4.368-2.956.368 1.7 1.308 2.932 3.036 2.932 2.704 0 5.052-2.764 5.052-5.032 0-.6-.256-.964-.556-.964zM23.32 21.888c-1.092 0-1.52-1.1-1.52-2.74 0-2.848 1.948-7.604 4.008-7.604.9 0 1.24 1.06 1.24 2.356 0 2.892-1.852 7.988-3.728 7.988zm37.404-8.5c-.652-.776-.888-1.832-.888-2.772 0-1.16.424-2.14.932-2.14s.664.5.664 1.196c0 1.164-.416 2.864-.708 3.716zm8.468 8.5c-1.092 0-1.52-1.264-1.52-2.74 0-2.748 1.948-7.604 4.024-7.604.9 0 1.22 1.052 1.22 2.356 0 2.892-1.82 7.988-3.724 7.988z" fill="#fff" />{"\n        "}</svg>{"\n      "}</span>{"\n      \n    "}</a></div>
        <div className="modal-backdrop h-full pointer-events-none invisible z-9999 [transition:opacity_0.35s,visibility_0.35s]" id="modal_backdrop" data-open={activeModal !== null} onClick={closeModal} />
        <div className="report-form-modal [box-shadow:rgba(14,19,24,0.25)_0px_2px_18px_0px,rgba(14,19,24,0.02)_0px_0px_1px_0px] box-border pointer-events-none duration-350 invisible z-10000" id="modal" role="dialog" aria-labelledby="termsTitle" aria-modal="true" tabIndex={-1} data-open={activeModal === "terms"} ref={activeModal === "terms" ? dialog : null}>
          <div className="form-content outline-offset-34" aria-labelledby="termsTitle" aria-describedby="termsDesc" tabIndex={0}>
            <h2 className="text-[calc(24px_*_var(--rfso,var(--bfso,1)))] font-bold" id="termsTitle">Terms &amp; Support</h2>
            <p className="form-body text-[#0e1318b3]" id="termsDesc">This website has been created with Canva, but the content is User Content that is subject to our <a className="no-underline" href="https://www.canva.com/policies/terms-of-use/" target="_blank">Terms of Use</a>. If you see anything that breaches our <a className="no-underline" href="https://www.canva.com/policies/acceptable-use-policy/" target="_blank">acceptable use policy</a>, please report it to our content review team.</p>
            <div className="form-buttons justify-end"><button className="tertiary-button items-center border-2 border-solid border-transparent rounded-[4px] box-border text-[#0d1216] cursor-pointer inline-flex font-normal h-[40px] justify-center leading-[1.6] m-0 max-w-full min-w-[80px] outline-offset-2 py-0 px-[6px] align-middle w-full [transition:background-color_0.2s]" id="form_close_initial" type="button" onClick={closeModal}>{"\n          "}<span className="inline-block text-[calc(14px_*_var(--rfso,var(--bfso,1)))] font-semibold max-w-full overflow-hidden py-0 px-[8px] text-ellipsis duration-200 whitespace-nowrap">
                  Close
                </span>{"\n        "}</button><button className="button items-center border-2 border-solid border-transparent rounded-[4px] box-border text-[#0e1318] cursor-pointer inline-flex font-normal h-[40px] justify-center leading-[1.6] m-0 max-w-full min-w-[80px] outline-offset-2 py-0 px-[6px] align-middle w-full [transition:background-color_0.2s]" id="form_report" type="button" onClick={() => window.open("https://www.canva.com/help/report-content/?source=design&link=" + encodeURIComponent("https://design-suporte.my.canva.site/shayfarias-bio"), "_blank", "noopener,noreferrer")}>{"\n          "}<span className="inline-block text-[calc(14px_*_var(--rfso,var(--bfso,1)))] font-semibold max-w-full overflow-hidden py-0 px-[8px] text-ellipsis duration-200 whitespace-nowrap">
                  Report
                </span>{"\n        "}</button></div>
          </div>
        </div>
        <div className="report-form-modal [box-shadow:rgba(14,19,24,0.25)_0px_2px_18px_0px,rgba(14,19,24,0.02)_0px_0px_1px_0px] box-border pointer-events-none duration-350 invisible z-10000" id="privacy_policy_modal" role="dialog" aria-label="Privacy Policy" aria-modal="true" tabIndex={-1} data-open={activeModal === "privacy"} ref={activeModal === "privacy" ? dialog : null}>
          <div className="form-content outline-offset-34" aria-describedby="privacyPolicyDesc">
            <p className="form-body text-[#0e1318b3]" id="privacyPolicyDesc">
              Personal data entered into this website may be collected and used according to the creator's own privacy practices. See our <a className="no-underline" href="https://www.canva.com/policies/privacy-policy/" target="_blank">Privacy Policy</a> to learn how Canva processes personal data.
            </p>
            <div className="form-buttons justify-end">
              <button className="tertiary-button items-center border-2 border-solid border-transparent rounded-[4px] box-border text-[#0d1216] cursor-pointer inline-flex font-normal h-[40px] justify-center leading-[1.6] m-0 max-w-full min-w-[80px] outline-offset-2 py-0 px-[6px] align-middle w-full [transition:background-color_0.2s]" id="form_close_privacy_policy" type="button" onClick={closeModal}>
                <span className="inline-block text-[calc(14px_*_var(--rfso,var(--bfso,1)))] font-semibold max-w-full overflow-hidden py-0 px-[8px] text-ellipsis duration-200 whitespace-nowrap">
                  Close
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ImportedSection() {
  return (
    <section className="[@media(max-width:375px)]:min-h-[calc(100_*_var(--1vh,1vh))] [@media(min-width:1024.05px)]:min-h-[calc(100_*_var(--1vh,1vh))] [@media(min-width:375.05px)_and_(max-width:480px)]:min-h-[calc(100_*_var(--1vh,1vh))] [@media(min-width:480.05px)_and_(max-width:768px)]:min-h-[calc(100_*_var(--1vh,1vh))] [@media(min-width:768.05px)_and_(max-width:1024px)]:min-h-[calc(100_*_var(--1vh,1vh))] relative [overflow:hidden] grid items-center grid-cols-[auto_100rem_auto] [z-index:0]" id="ywa2j5cWzCzNsGtQ">
      <div className="[@media(min-width:768.05px)_and_(max-width:1024px)]:left-[0%] grid absolute [min-height:100%] [min-width:100%]" style={{ gridArea: "1 / 1 / 2 / 4" } as CSSProperties} id="oG2QXD3todseD075">
        <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:2/2/3/3] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:2/2/3/3] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:2/2/3/3] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:2/2/3/3] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:2/2/3/3] [z-index:0]" id="fStPMaWNfkwuH197">
          <div className="box-border [width:100%] [height:100%]" style={{ transform: "rotate(0deg)" }} id="nxv84ryASDvWp2WI">
            <div className="[width:100%] [height:100%]" style={{ opacity: "1" }} id="yQhltUjSwEsl1Wgj">
              <div className="[background-color:rgb(0,_0,_0)] [width:100%] [height:100%] [overflow:hidden] relative" style={{ opacity: "1", transform: "scale(1, 1)" }} id="jruTSIS9qjiwLxML" />
            </div>
          </div>
        </div>
      </div>
      <div className="grid relative" style={{ gridArea: "1 / 2 / 2 / 3" } as CSSProperties} id="aMutp45whYwFE5Wd">
        <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:2/2/3/3] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:2/2/3/3] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:2/2/3/3] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:2/2/3/3] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:2/2/3/3]" id="JSFKsKpE6UpA3kPd">
          <div className="grid relative" style={{ gridArea: "2 / 2 / 3 / 3" } as CSSProperties} id="LYn8PkC0jBr2kfZ8">
            <div className="[@media(max-width:375px)]:mt-[-0.14659%] [@media(max-width:375px)]:mr-[0%] [@media(max-width:375px)]:mb-[-1.23589%] [@media(max-width:375px)]:ml-[0%] [@media(max-width:375px)]:relative [@media(max-width:375px)]:[clip-path:polygon(calc(0%)_calc(0%_+_0.146412rem),calc(100%)_calc(0%_+_0.146412rem),calc(100%)_calc(100%_-_1.2344rem),calc(0%)_calc(100%_-_1.2344rem))] [@media(max-width:375px)]:[grid-area:2/2/43/43] [@media(min-width:1024.05px)]:mt-[-0.14659%] [@media(min-width:1024.05px)]:mr-[0%] [@media(min-width:1024.05px)]:mb-[-1.23589%] [@media(min-width:1024.05px)]:ml-[0%] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[clip-path:polygon(calc(0%)_calc(0%_+_0.146412rem),calc(100%)_calc(0%_+_0.146412rem),calc(100%)_calc(100%_-_1.2344rem),calc(0%)_calc(100%_-_1.2344rem))] [@media(min-width:1024.05px)]:[grid-area:2/2/43/43] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[-0.14659%] [@media(min-width:375.05px)_and_(max-width:480px)]:mr-[0%] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[-1.23589%] [@media(min-width:375.05px)_and_(max-width:480px)]:ml-[0%] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[clip-path:polygon(calc(0%)_calc(0%_+_0.146412rem),calc(100%)_calc(0%_+_0.146412rem),calc(100%)_calc(100%_-_1.2344rem),calc(0%)_calc(100%_-_1.2344rem))] [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:2/2/43/43] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[-0.14659%] [@media(min-width:480.05px)_and_(max-width:768px)]:mr-[0%] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[-1.23589%] [@media(min-width:480.05px)_and_(max-width:768px)]:ml-[0%] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[clip-path:polygon(calc(0%)_calc(0%_+_0.146412rem),calc(100%)_calc(0%_+_0.146412rem),calc(100%)_calc(100%_-_1.2344rem),calc(0%)_calc(100%_-_1.2344rem))] [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:2/2/43/43] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[-0.14659%] [@media(min-width:768.05px)_and_(max-width:1024px)]:mr-[0%] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[-1.23589%] [@media(min-width:768.05px)_and_(max-width:1024px)]:ml-[0%] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[clip-path:polygon(calc(0%)_calc(0%_+_0.146412rem),calc(100%)_calc(0%_+_0.146412rem),calc(100%)_calc(100%_-_1.2344rem),calc(0%)_calc(100%_-_1.2344rem))] [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:2/2/43/43] [z-index:1] pointer-events-none" id="YRQV87BcNzLIoNnw">
              <div className="pt-[255.864%]" style={{ transform: "rotate(0deg)" }} id="mpW28iDWjwVOIvwX">
                <div className="absolute [top:0px] [left:0px] [width:100%] [height:100%]" id="VOj5ilteHP2DVEsK">
                  <div className="[width:100%] [height:100%]" style={{ opacity: "1" }} id="MnMT3jVz9BacC6mo">
                    <div className="[width:100%] [height:100%] [overflow:hidden] relative" style={{ transform: "scale(1, 1)" }} id="Rm0PbQB29yMeUlyx">
                      <div className="[width:calc(100%_*_max(1,_var(--scale-fill,_1)))] [height:calc(100%_/_min(1,_var(--scale-fill,_1)))] absolute [top:50%] [left:50%]" style={{ opacity: "1", animation: "auto ease 0s 1 normal none running none" } as CSSProperties} id="W9Aylrge04kPIlmb">
                        <img className="[-webkit-user-drag:none] [width:100%] [height:100%] block object-cover [object-position:50%_50%]" style={{ transform: "translate(-50%, -50%) rotate(0deg)" }} src="/site-assets/5972bdd19a819984.png" alt="" fetchPriority="high" width={938} height={2400} srcSet="/site-assets/d527d71820702436.png 563w, /site-assets/5972bdd19a819984.png 938w" sizes="(max-width: 375px) 99.87885629vw, (min-width: 375.05px) and (max-width: 480px) 99.87885629vw, (min-width: 480.05px) and (max-width: 768px) 99.87885629vw, (min-width: 768.05px) and (max-width: 1024px) 99.87885629vw, (min-width: 1024.05px) 99.87885629vw" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:3/20/5/24] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:3/20/5/24] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:3/20/5/24] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:3/20/5/24] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:3/20/5/24] [z-index:9]" id="tBkHEMiJyqJxm7WC">
              <div className="box-border [width:100%] [height:100%]" id="szdrBrVwL9AA19yN">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-d923b84c-feef-4b0e-900b-bf5c000ffbd5, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="22">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="CukvodyHX98xEW7k">
                      <p className="[color:rgb(239,_235,_236)] [line-height:1.38744em] text-center" style={{ fontFamily: "YAFdJjbTu24-1" }} id="FREMBV6ek1XyHXzQ">
                        <span className="[color:rgb(239,_235,_236)]" id="RF9PpUVYOw3Zaqm9">Bem vindo (a)</span>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:4/12/6/33] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:4/12/6/33] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:4/12/6/33] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:4/12/6/33] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:4/12/6/33] [z-index:6]" id="wVIqbyqEte88cckT">
              <div className="box-border [width:100%] [height:100%]" id="HieRKJtJRY5TSMRf">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-28e98dc9-df1a-4737-a671-22b498b8637b, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="30">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="IvpVLGONISG6nEIf">
                      <p className="[color:rgb(255,_255,_255)] [direction:ltr] [line-height:1.39507em] text-center normal-case [letter-spacing:0em]" style={{ fontFamily: "YAFdJjbTu24-1", marginLeft: "0em" }} id="GXxOuEq43LQzIhIw">
                        <span className="no-underline [color:rgb(239,_235,_236)]" id="qM7WDGfNI35L3mPd">alguns</span>
                        <span className="no-underline [color:rgb(255,_255,_255)]" id="T0VVqqvVrbj6Q833">{" "}</span>
                        <span className="no-underline [color:rgb(222,_163,_90)]" id="CSyXuQhymvLhd26v">links úteis</span>
                        <span className="no-underline [color:rgb(255,_255,_255)]" id="n3vasWleJI0EiOF7">{" "}</span>
                        <span className="no-underline [color:rgb(239,_235,_236)]" id="wDzoLj10HnQyhaPQ">abaixo:</span>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:7/4/8/40] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:7/4/8/40] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:7/4/8/40] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:7/4/8/40] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:7/4/8/40] [z-index:20]" id="ZyfKqDoxOSZRRdnJ">
              <div className="box-border [width:100%] [height:100%]" id="YIJoTFT0p8zOaN74">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-3866abed-9c89-4083-9770-9472146a8b1d, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="42">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_0.13)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="V3KjlUVUTzK1GaYi">
                      <p className="[color:rgb(222,_163,_90)] [line-height:0.937626em] text-center" style={{ fontFamily: "YAFdJjbTu24-1" }} id="lximOqE1fE59Vxch">
                        <span className="[color:rgb(222,_163,_90)]" id="tEyol9f7U5sTGMph">Atendimento</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:9/8/10/37] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:9/8/10/37] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:9/8/10/37] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:9/8/10/37] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:9/8/10/37] [z-index:22]" id="VcuYRK06C8AAYJ4P">
              <div className="box-border [width:100%] [height:100%]" id="Ej0X3KmOI0F7oD5l">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-0f72566b-6382-4e8e-8df1-c685f8df7e2c, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="49">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="L5pRlkwHxu47F2d7">
                      <p className="[color:rgb(239,_235,_236)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="IBMRJotkGRLLJ0GP">
                        <span className="[color:rgb(239,_235,_236)]" id="ubCHlDrAuJQMTVpg">Nossos procedimentos incluem atendimento para sobrancelhas, lábios e pele. Solicite nosso catálogo para saber mais e fique linda no nosso studio.</span>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:11/18/14/30] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:11/18/14/30] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:11/18/14/30] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:11/18/14/30] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:11/18/14/30] [z-index:19]" id="hP0wNm1BKYqPC2Ag">
              <div className="pt-[10.5417%]" id="BEcdco5XNBVf1N2a">
                <div className="absolute [top:0px] [left:0px] [width:100%] [height:100%]" id="nuYBqHwn4L8gtYpP">
                  <div className="[width:100%] [height:100%]">
                    <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-6c46a1f9-341d-41be-9f7a-b2119edfdca6, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="58">
                      <a className="no-underline [pointer-events:all]" href="https://wa.link/i57rhp" id="NFZZKFVKdjywtKpM" rel="noopener" target="_blank">
                        <div className="[width:100%] [height:100%]" style={{ opacity: "1" }} id="YdJQbwYhNi5NwPia">
                          <div className="[width:100%] [height:100%] [overflow:hidden] relative" style={{ transform: "scale(1, 1)" }} id="IFmxcOj0XxWyQFiW">
                            <div className="[width:calc(100%_*_max(1,_var(--scale-fill,_1)))] [height:calc(100%_/_min(1,_var(--scale-fill,_1)))] absolute [top:50%] [left:50%]" style={{ opacity: "1", animation: "auto ease 0s 1 normal none running none" } as CSSProperties} id="Z7h5BZ98aHWHD79q">
                              <img className="[-webkit-user-drag:none] [width:100%] [height:100%] block object-cover [object-position:50%_50%]" style={{ transform: "translate(-50%, -50%) rotate(0deg)" }} src="/site-assets/dd3d1f34be02bcb0.png" alt="Golden footer" loading="lazy" />
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:12/13/13/32] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:12/13/13/32] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:12/13/13/32] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:12/13/13/32] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:12/13/13/32] [z-index:21] pointer-events-none" id="IevovTUc1UDg8BU1">
              <div className="box-border [width:100%] [height:100%]" id="zFRwVsSQ0nggebtO">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-8e12c64b-bca6-4be6-94c2-3e11b32aedbd, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="67">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="gZVTPMR6wVxEPr5a">
                      <p className="[color:rgb(0,_0,_0)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="YGf7n3Oq42jqqcNk">
                        <a className="no-underline [font-weight:700] [pointer-events:all]" style={{ color: "rgb(0, 0, 0)" }} href="https://wa.link/i57rhp" id="GnS9Fv55FRK98f6b" rel="noopener" target="_blank">CLIQUE PARA AGENDAMENTO</a>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:15/9/16/35] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:15/9/16/35] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:15/9/16/35] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:15/9/16/35] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:15/9/16/35] [z-index:7]" id="VhqPMROgM9kUwQeL">
              <div className="box-border [width:100%] [height:100%]" id="bGhWuLxSrzcXCXAf">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-5c141e6c-5e12-4536-83be-a8210e167671, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="75">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="IL08RHoRXvStXYrA">
                      <p className="[color:rgb(222,_163,_90)] [line-height:1.39081em] text-center" style={{ fontFamily: "YAFdJjbTu24-1" }} id="DHNc5iP0wzWUu8AF">
                        <span className="[color:rgb(222,_163,_90)]" id="zSsUnyMnyPS95Yal">Curso Design de sobrancelhas</span>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:17/6/18/36] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:17/6/18/36] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:17/6/18/36] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:17/6/18/36] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:17/6/18/36] [z-index:8]" id="Anfxxiz9QcYCqgdt">
              <div className="box-border [width:100%] [height:100%]" id="QH2kcTDTC7OY8oGF">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-2623c5a2-b5ec-4947-ae11-2a2831d2fd30, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="83">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="vjYzTZ7VPlln4tDD">
                      <p className="[color:rgb(239,_235,_236)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="nvqev7UAGm7sMnRQ">
                        <span className="[color:rgb(239,_235,_236)]" id="v9fWIkMzagRHReNn"> Todos os segredinhos para um Design perfeito e finalização com alinhamento</span>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:19/15/22/27] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:19/15/22/27] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:19/15/22/27] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:19/15/22/27] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:19/15/22/27] [z-index:2]" id="UbzzDmJZVVEUIzsU">
              <div className="pt-[10.5417%]" id="eQ0Bm0cR2Zrwk0JS">
                <div className="absolute [top:0px] [left:0px] [width:100%] [height:100%]" id="BrtyDOwq4WdIQveQ">
                  <div className="[width:100%] [height:100%]">
                    <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-f832ac1d-3ec4-4de3-a76f-43978b08c6b5, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="92">
                      <a className="no-underline [pointer-events:all]" href="https://wa.link/eff3y6" id="rtunKKdgHC53n3kM" rel="noopener" target="_blank">
                        <div className="[width:100%] [height:100%]" style={{ opacity: "1" }} id="DfVzcjJF2yVzka16">
                          <div className="[width:100%] [height:100%] [overflow:hidden] relative" style={{ transform: "scale(1, 1)" }} id="RF7PwsnwDbk53z1x">
                            <div className="[width:calc(100%_*_max(1,_var(--scale-fill,_1)))] [height:calc(100%_/_min(1,_var(--scale-fill,_1)))] absolute [top:50%] [left:50%]" style={{ opacity: "1", animation: "auto ease 0s 1 normal none running none" } as CSSProperties} id="TLnCAxcvhu3RUXSW">
                              <img className="[-webkit-user-drag:none] [width:100%] [height:100%] block object-cover [object-position:50%_50%]" style={{ transform: "translate(-50%, -50%) rotate(0deg)" }} src="/site-assets/dd3d1f34be02bcb0.png" alt="Golden footer" loading="lazy" />
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:20/11/21/34] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:20/11/21/34] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:20/11/21/34] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:20/11/21/34] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:20/11/21/34] [z-index:10] pointer-events-none" id="b5asYvRqwXDFWxJA">
              <div className="box-border [width:100%] [height:100%]" id="iEvY5dUUBTEbPWnO">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-edd05813-46f9-4851-85d7-4b881239b719, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="101">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="bdMBqHeeBov4XXBO">
                      <p className="[color:rgb(0,_0,_0)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="rxWQh3zQ6np3jWou">
                        <a className="no-underline [font-weight:700] [pointer-events:all]" style={{ color: "rgb(0, 0, 0)" }} href="https://wa.link/eff3y6" id="Z396vqED12MOzOSN" rel="noopener" target="_blank">CLIQUE AQUI PARA SABER MAIS</a>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:23/3/24/39] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:23/3/24/39] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:23/3/24/39] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:23/3/24/39] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:23/3/24/39] [z-index:11]" id="l381a5es8qe4Puyf">
              <div className="box-border [width:100%] [height:100%]" id="NXexG3ujcgc1OR4x">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-2a516020-5c50-49ed-a511-165862da136a, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="109">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_0.13)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="Knm7b6o0jNkypeCj">
                      <p className="[color:rgb(222,_163,_90)] [line-height:0.937626em] text-center" style={{ fontFamily: "YAFdJjbTu24-1" }} id="uf4RdI9hPilY3uIU">
                        <span className="[color:rgb(222,_163,_90)]" id="sKXJKWmPYPVAwydS">Curso Micropigmentação de sobrancelhas</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:25/7/26/38] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:25/7/26/38] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:25/7/26/38] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:25/7/26/38] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:25/7/26/38] [z-index:12]" id="XTKXiowqKKYg8MuZ">
              <div className="box-border [width:100%] [height:100%]" id="PfWboPNGE4PVqKhS">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-9cb22743-0f35-45f9-86d0-a90af07accad, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="116">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="KWyuTibvMMsUqBfS">
                      <p className="[color:rgb(239,_235,_236)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="lZtkSDd6Iql51j4f">
                        <span className="[color:rgb(239,_235,_236)]" id="QJv0FZ4lDElIdCwu">Domine o alinhamento perfeito e uma técnica de aplicação descomplicada e simples sem muita enrolação! </span>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:27/16/30/28] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:27/16/30/28] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:27/16/30/28] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:27/16/30/28] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:27/16/30/28] [z-index:3]" id="J9EPb9PXPGHpBssA">
              <div className="pt-[10.5417%]" id="Q8nljzVKBtkQjVxd">
                <div className="absolute [top:0px] [left:0px] [width:100%] [height:100%]" id="wWo5gntnxCkyf5RA">
                  <div className="[width:100%] [height:100%]">
                    <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-9179535a-6374-49d1-846d-a8290428fd47, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="125">
                      <a className="no-underline [pointer-events:all]" href="https://wa.link/11h0em" id="ESHJ46E1k6JvGsBh" rel="noopener" target="_blank">
                        <div className="[width:100%] [height:100%]" style={{ opacity: "1" }} id="Nbyn3fbi88saOyg1">
                          <div className="[width:100%] [height:100%] [overflow:hidden] relative" style={{ transform: "scale(1, 1)" }} id="jXT570IEVzZEtomk">
                            <div className="[width:calc(100%_*_max(1,_var(--scale-fill,_1)))] [height:calc(100%_/_min(1,_var(--scale-fill,_1)))] absolute [top:50%] [left:50%]" style={{ opacity: "1", animation: "auto ease 0s 1 normal none running none" } as CSSProperties} id="c6zt5qHmxb4gpPch">
                              <img className="[-webkit-user-drag:none] [width:100%] [height:100%] block object-cover [object-position:50%_50%]" style={{ transform: "translate(-50%, -50%) rotate(0deg)" }} src="/site-assets/dd3d1f34be02bcb0.png" alt="Golden footer" loading="lazy" />
                            </div>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:28/14/29/31] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:28/14/29/31] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:28/14/29/31] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:28/14/29/31] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:28/14/29/31] [z-index:13] pointer-events-none" id="E9JcrZ2KVDvbaMqh">
              <div className="box-border [width:100%] [height:100%]" id="DNzBjATKCSMIhR4q">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-3b2dc89b-3f46-47bc-8e5c-b7a03317fe77, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="134">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="pMK7fcCV7J4R0BXv">
                      <p className="[color:rgb(0,_0,_0)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="SGQi1hF4qNKwA7tN">
                        <a className="no-underline [font-weight:700] [pointer-events:all]" style={{ color: "rgb(0, 0, 0)" }} href="https://wa.link/11h0em" id="oxlBMiRqfDBYMNLc" rel="noopener" target="_blank">CLIQUE AQUI PARA SABER MAIS</a>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:31/5/32/41] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:31/5/32/41] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:31/5/32/41] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:31/5/32/41] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:31/5/32/41] [z-index:14]" id="mVtsA7On4MrNc5vQ">
              <div className="box-border [width:100%] [height:100%]" id="R4WJk6shz1FKHRtJ">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-ab9145f8-aa14-479e-be55-362d30b7e1d5, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="142">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_0.13)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_0.13)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_0.13)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="leA1ZO0VFk3snLCG">
                      <p className="[color:rgb(222,_163,_90)] [line-height:0.937626em] text-center" style={{ fontFamily: "YAFdJjbTu24-1" }} id="BKciBL44kCgjMCQJ">
                        <span className="[color:rgb(222,_163,_90)]" id="tSX4zTGqqVkQRpw9">ASSESSORIA</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:33/21/34/25] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:33/21/34/25] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:33/21/34/25] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:33/21/34/25] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:33/21/34/25] [z-index:15]" id="j4pDLV8ljGX4ipI5">
              <div className="box-border [width:100%] [height:100%]" id="bkgVIYoNAGyNnGXE">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-f5188022-7949-428d-bdca-0df182270065, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="149">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="HKTXN7O70srBLFHw">
                      <p className="[color:rgb(239,_235,_236)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="p2F1mwEOZkiwI688">
                        <span className="[color:rgb(239,_235,_236)]" id="FxOolDJH9G7b7rOx">Fale comigo outros assuntos</span>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid relative" style={{ gridArea: "35 / 17 / 36 / 29" } as CSSProperties} id="LbJNSd6TrTkhvnaH">
              <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:2/2/5/5] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:2/2/5/5] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:2/2/5/5] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:2/2/5/5] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:2/2/5/5] [z-index:4]" id="VPLXIs76OKuLLA6r">
                <div className="pt-[10.5417%]" id="T2lVKrBF5Z1RqBMQ">
                  <div className="absolute [top:0px] [left:0px] [width:100%] [height:100%]" id="cUj37D4htZT1klvW">
                    <div className="[width:100%] [height:100%]">
                      <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-ed4d3897-cdc0-4adf-9f3f-986e5c3c83a3, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="159">
                        <a className="no-underline [pointer-events:all]" href="https://wa.link/75ql7y" id="N8VD2tIzkWel4kp5" rel="noopener" target="_blank">
                          <div className="[width:100%] [height:100%]" style={{ opacity: "1" }} id="DnTzg1wnufoldGBF">
                            <div className="[width:100%] [height:100%] [overflow:hidden] relative" style={{ transform: "scale(1, 1)" }} id="Kf74M0JnGrMne4lp">
                              <div className="[width:calc(100%_*_max(1,_var(--scale-fill,_1)))] [height:calc(100%_/_min(1,_var(--scale-fill,_1)))] absolute [top:50%] [left:50%]" style={{ opacity: "1", animation: "auto ease 0s 1 normal none running none" } as CSSProperties} id="oV6irqo3ZUXfzD1L">
                                <img className="[-webkit-user-drag:none] [width:100%] [height:100%] block object-cover [object-position:50%_50%]" style={{ transform: "translate(-50%, -50%) rotate(0deg)" }} src="/site-assets/dd3d1f34be02bcb0.png" alt="Golden footer" loading="lazy" />
                              </div>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:3/3/4/4] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:3/3/4/4] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:3/3/4/4] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:3/3/4/4] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:3/3/4/4] [z-index:16] pointer-events-none" id="pI5xOTXMxBvuQaF4">
                <div className="box-border [width:100%] [height:100%]" id="gXmSwTWW5bHNSSNu">
                  <div className="[width:100%] [height:100%]">
                    <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-ea046049-2bc1-4da6-925f-20450596c306, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="168">
                      <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="Y0fCwASaDvBTRyyO">
                        <p className="[color:rgb(0,_0,_0)] [line-height:1.39727em] text-center" style={{ fontFamily: "YAFdJhmxbVQ-1" }} id="zxoCBmOCp5bNLJlq">
                          <a className="no-underline [font-weight:700] [pointer-events:all]" style={{ color: "rgb(0, 0, 0)" }} href="https://wa.link/75ql7y" id="h7edZsw7Rmxw5E5U" rel="noopener" target="_blank">CLIQUE AQUI </a>
                          <br />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:37/10/42/19] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:37/10/42/19] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:37/10/42/19] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:37/10/42/19] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:37/10/42/19] [z-index:5]" id="YJkngThPKhtLzhD9">
              <div className="pt-[100%]" id="HQODjQzx6q7cTKCf">
                <div className="absolute [top:0px] [left:0px] [width:100%] [height:100%]" id="rSRSZswOJVxR9sgc">
                  <div className="[width:100%] [height:100%]">
                    <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-LEFT-4c886650-75d5-429a-ada1-dbc953728fb3, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="177">
                      <div className="[width:100%] [height:100%]" style={{ opacity: "1" }} id="rep4g8VaujMsN3RE">
                        <div className="[width:100%] [height:100%] [overflow:hidden] relative" style={{ transform: "scale(1, 1)" }} id="eEvRlv4V9c7pNfnO">
                          <div className="[width:calc(100%_*_max(1,_var(--scale-fill,_1)))] [height:calc(100%_/_min(1,_var(--scale-fill,_1)))] absolute [top:50%] [left:50%]" style={{ opacity: "1", animation: "auto ease 0s 1 normal none running none" } as CSSProperties} id="bMhNVc12IzZJ90Ng">
                            <img className="[-webkit-user-drag:none] [width:100%] [height:100%] block object-cover [object-position:50%_50%]" style={{ transform: "translate(-50%, -50%) rotate(0deg)" }} src="/site-assets/55bc58d3f289a72c.png" loading="lazy" srcSet="/site-assets/8bc0140950fa6070.png 205w, /site-assets/55bc58d3f289a72c.png 308w" sizes="(max-width: 375px) 8.89739932vw, (min-width: 375.05px) and (max-width: 480px) 8.89739932vw, (min-width: 480.05px) and (max-width: 768px) 8.89739932vw, (min-width: 768.05px) and (max-width: 1024px) 8.89739932vw, (min-width: 1024.05px) 8.89739932vw" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:38/22/40/23] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:38/22/40/23] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:38/22/40/23] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:38/22/40/23] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:38/22/40/23] [z-index:17]" id="ChShTCIzwHW8iBLs">
              <div className="box-border [width:100%] [height:100%]" id="fokFWKMlvPf3fhQ0">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-3b92132e-c1ef-4912-a04d-6f4f617d1022, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="185">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="fykyoIKN8Q9gqZUM">
                      <p className="[color:rgb(0,_0,_0)] [line-height:1.34887em] text-center normal-case [letter-spacing:-0.074em]" style={{ fontFamily: "YAFdJjbTu24-1" }} id="hYsKKQ8aZsTfaIUH">
                        <span className="[color:rgb(0,_0,_0)]" id="YnETpILVcoodN6lL">© Copyright 2024. Todos os direitos reservados</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="[@media(max-width:375px)]:relative [@media(max-width:375px)]:[grid-area:39/26/41/42] [@media(min-width:1024.05px)]:relative [@media(min-width:1024.05px)]:[grid-area:39/26/41/42] [@media(min-width:375.05px)_and_(max-width:480px)]:relative [@media(min-width:375.05px)_and_(max-width:480px)]:[grid-area:39/26/41/42] [@media(min-width:480.05px)_and_(max-width:768px)]:relative [@media(min-width:480.05px)_and_(max-width:768px)]:[grid-area:39/26/41/42] [@media(min-width:768.05px)_and_(max-width:1024px)]:relative [@media(min-width:768.05px)_and_(max-width:1024px)]:[grid-area:39/26/41/42] [z-index:18]" id="aI4C562pA3jkqSPr">
              <div className="box-border [width:100%] [height:100%]" id="isj3lZhzOoKhsQka">
                <div className="[width:100%] [height:100%]">
                  <div className="animated [width:100%] [height:100%]" style={{ animation: "1000ms ease 100ms 1 normal both running pan-RIGHT-264220e0-74e5-44cc-9063-381375cace07, 400ms linear 0s 1 normal both running linear_fade", transform: "translate(0px)", opacity: "1" } as CSSProperties} data-site-import-responsive="192">
                    <div className="[@media(max-width:375px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(max-width:375px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:1024.05px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:375.05px)_and_(max-width:480px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:480.05px)_and_(max-width:768px)]:mt-[calc(var(--first-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mb-[calc(var(--last-font-size)_*_-0.1)] [@media(min-width:768.05px)_and_(max-width:1024px)]:mt-[calc(var(--first-font-size)_*_-0.1)] flex box-border flex-col justify-start [width:100%] [height:100%]" style={{ opacity: "1" }} id="tXVXOPCVu4MRYai0">
                      <p className="[color:rgb(0,_0,_0)] [line-height:1.34887em] text-center normal-case [letter-spacing:-0.074em]" style={{ fontFamily: "YAFdJjbTu24-1" }} id="D4vb9JvHt4D5rGFx">
                        <a className="no-underline [pointer-events:all]" style={{ color: "rgb(0, 0, 0)" }} href="https://www.instagram.com/flaviaandrade.design/" id="LZgfFT12O2Nt2wa5" rel="noopener" target="_blank">Designed by: Flavia Andrade</a>
                        <br />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
