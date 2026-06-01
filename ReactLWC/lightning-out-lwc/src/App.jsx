import { useEffect, useRef, useState } from "react";

const SALESFORCE_APP_ID    = "06PgL0000059i5N";
const FRONTDOOR_URL        = "https://orgfarm-77b88cd09f-dev-ed.develop.my.salesforce.com/secur/frontdoor.jsp?sid=https://orgfarmdomain-dev-ed.develop.my.salesforce.com/secur/frontdoor.jsp?sid=00DgL000000mKpU!AQEAQFCDYJ2CWRObplZuhnbhordfFyJkgdjbyHx3dlrbCSMoQSaKoBF8d9jevyt_VoDa9fgbCcE1UOllmI0ASHmQpq_d4tGg";
const LWC_COMPONENT        = "c-account-finder"; // kebab-case of your LWC name

export default function App() {

    function mountLightningOut() {
        try {
            setStatus("Mounting Lightning Out...");

            // Create <lightning-out-application> element
            const lightningApp = document.createElement("lightning-out-application");
            lightningApp.setAttribute("app-id", SALESFORCE_APP_ID);
            lightningApp.setAttribute("frontdoor-url", FRONTDOOR_URL);
            lightningApp.setAttribute("components", LWC_COMPONENT);

            // Create your LWC custom element
            const lwcElement = document.createElement(LWC_COMPONENT);
            lwcElement.style.cssText = "--custom-color: brown;";
            // lwcElement.setAttribute("rating-filter","Hot");

            // Listen for ready event
            lightningApp.addEventListener("lightning-out-ready", () => {
                setStatus("✅ Lightning Out Ready!");
                console.log("Lightning Out 2.0 loaded successfully");
            });

            lightningApp.addEventListener("lightning-out-error", (e) => {
                setError("❌ Error: " + e.detail);
                console.error("Lightning Out error:", e.detail);
            });

            // Mount to container
            containerRef.current.appendChild(lightningApp);
            containerRef.current.appendChild(lwcElement);

        } catch (err) {
            setError("❌ Mount failed: " + err.message);
            console.error(err);
        }
    }

    const containerRef = useRef(null);
    const [status, setStatus]   = useState("Initializing...");
    const [error, setError]     = useState(null);

    useEffect(() => {
        // Wait for Lightning Out 2.0 library to load
        const interval = setInterval(() => {
            if (customElements.get("lightning-out-application")) {
                clearInterval(interval);
                mountLightningOut();
            }
        }, 200);

        return () => clearInterval(interval);
    }, []);

    

    return (
    <div>
        <p style={{ fontFamily: "monospace" }}>Status: {status}</p>
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div
            ref={containerRef}
            id="lightning-container"
            style={{
                height: "500px",
                width: "100%",
                overflow: "auto",
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
            }}
        />
    </div>
);
}
