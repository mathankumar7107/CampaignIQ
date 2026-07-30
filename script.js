/* =========================================
   CAMPAIGN IQ
   Digital Marketing Campaign Analyzer
========================================= */


/* =========================================
   ELEMENTS
========================================= */

const campaignForm = document.getElementById("campaignForm");

const campaignNameInput =
    document.getElementById("campaignName");

const adSpendInput =
    document.getElementById("adSpend");

const impressionsInput =
    document.getElementById("impressions");

const clicksInput =
    document.getElementById("clicks");

const leadsInput =
    document.getElementById("leads");

const conversionsInput =
    document.getElementById("conversions");

const revenueInput =
    document.getElementById("revenue");


/* Results */

const resultCampaign =
    document.getElementById("resultCampaign");

const ctrResult =
    document.getElementById("ctrResult");

const cpcResult =
    document.getElementById("cpcResult");

const conversionResult =
    document.getElementById("conversionResult");

const cpaResult =
    document.getElementById("cpaResult");

const roasResult =
    document.getElementById("roasResult");

const roiResult =
    document.getElementById("roiResult");

const performanceTitle =
    document.getElementById("performanceTitle");

const performanceDescription =
    document.getElementById("performanceDescription");

const performanceBadge =
    document.getElementById("performanceBadge");

const recommendationText =
    document.getElementById("recommendationText");

const historyTable =
    document.getElementById("historyTable");


/* Buttons */

const loadExample =
    document.getElementById("loadExample");

const clearHistory =
    document.getElementById("clearHistory");

const themeToggle =
    document.getElementById("themeToggle");

const topButton =
    document.getElementById("topButton");


/* =========================================
   UTILITY FUNCTIONS
========================================= */

function getNumber(input) {

    const value = Number(input.value);

    return Number.isFinite(value) ? value : 0;

}


function formatPercent(value) {

    return `${value.toFixed(2)}%`;

}


function formatCurrency(value) {

    return `$${value.toFixed(2)}`;

}


function formatROAS(value) {

    return `${value.toFixed(2)}x`;

}


/* =========================================
   CAMPAIGN ANALYSIS
========================================= */

campaignForm.addEventListener("submit", function (event) {

    event.preventDefault();


    /* Get Input Values */

    const campaignName =
        campaignNameInput.value.trim();

    const adSpend =
        getNumber(adSpendInput);

    const impressions =
        getNumber(impressionsInput);

    const clicks =
        getNumber(clicksInput);

    const leads =
        getNumber(leadsInput);

    const conversions =
        getNumber(conversionsInput);

    const revenue =
        getNumber(revenueInput);


    /* =====================================
       VALIDATION
    ===================================== */

    if (campaignName === "") {

        alert("Please enter a campaign name.");

        campaignNameInput.focus();

        return;
    }


    if (adSpend <= 0) {

        alert("Ad Spend must be greater than 0.");

        adSpendInput.focus();

        return;
    }


    if (impressions <= 0) {

        alert("Impressions must be greater than 0.");

        impressionsInput.focus();

        return;
    }


    if (clicks < 0 || clicks > impressions) {

        alert(
            "Clicks cannot be negative or greater than impressions."
        );

        clicksInput.focus();

        return;
    }


    if (leads < 0 || leads > clicks) {

        alert(
            "Leads cannot be negative or greater than clicks."
        );

        leadsInput.focus();

        return;
    }


    if (conversions < 0 || conversions > clicks) {

        alert(
            "Conversions cannot be negative or greater than clicks."
        );

        conversionsInput.focus();

        return;
    }


    if (revenue < 0) {

        alert("Revenue cannot be negative.");

        revenueInput.focus();

        return;
    }


    /* =====================================
       CALCULATE METRICS
    ===================================== */

    let ctr = 0;
    let cpc = 0;
    let conversionRate = 0;
    let cpa = 0;
    let roas = 0;
    let roi = 0;


    /* CTR */

    if (impressions > 0) {

        ctr =
            (clicks / impressions) * 100;

    }


    /* CPC */

    if (clicks > 0) {

        cpc =
            adSpend / clicks;

    }


    /* Conversion Rate */

    if (clicks > 0) {

        conversionRate =
            (conversions / clicks) * 100;

    }


    /* CPA */

    if (conversions > 0) {

        cpa =
            adSpend / conversions;

    }


    /* ROAS */

    if (adSpend > 0) {

        roas =
            revenue / adSpend;

    }


    /* ROI */

    if (adSpend > 0) {

        roi =
            ((revenue - adSpend) / adSpend) * 100;

    }


    /* =====================================
       DISPLAY RESULTS
    ===================================== */

    resultCampaign.textContent =
        `Analysis for "${campaignName}"`;


    ctrResult.textContent =
        formatPercent(ctr);


    cpcResult.textContent =
        formatCurrency(cpc);


    conversionResult.textContent =
        formatPercent(conversionRate);


    cpaResult.textContent =
        conversions > 0
            ? formatCurrency(cpa)
            : "N/A";


    roasResult.textContent =
        formatROAS(roas);


    roiResult.textContent =
        formatPercent(roi);


    /* =====================================
       PERFORMANCE EVALUATION
    ===================================== */

    const performance =
        evaluateCampaign(
            ctr,
            conversionRate,
            roas,
            roi
        );


    performanceTitle.textContent =
        performance.title;


    performanceDescription.textContent =
        performance.description;


    performanceBadge.textContent =
        performance.status;


    performanceBadge.className =
        `performance-badge ${performance.className}`;


    /* =====================================
       SMART RECOMMENDATION
    ===================================== */

    recommendationText.textContent =
        generateRecommendation(
            ctr,
            conversionRate,
            roas,
            roi,
            cpc
        );


    /* =====================================
       SAVE HISTORY
    ===================================== */

    const campaignData = {

        id: Date.now(),

        name: campaignName,

        ctr: ctr,

        cpc: cpc,

        conversionRate: conversionRate,

        cpa: cpa,

        roas: roas,

        roi: roi,

        status: performance.status

    };


    saveCampaign(campaignData);

    displayHistory();


    /* =====================================
       SCROLL TO RESULTS
    ===================================== */

    document
        .getElementById("results")
        .scrollIntoView({
            behavior: "smooth"
        });

});


/* =========================================
   PERFORMANCE EVALUATION
========================================= */

function evaluateCampaign(
    ctr,
    conversionRate,
    roas,
    roi
) {


    /*
        Simple beginner-friendly scoring system.

        Excellent:
        ROAS >= 3
        ROI >= 200%
        CTR >= 3%

        Good:
        ROAS >= 2
        ROI >= 100%

        Otherwise:
        Needs Improvement
    */


    if (
        roas >= 3 &&
        roi >= 200 &&
        ctr >= 3
    ) {

        return {

            title: "Excellent Campaign",

            description:
                "Your campaign is performing strongly across key marketing metrics.",

            status: "EXCELLENT",

            className: "excellent"

        };

    }


    if (
        roas >= 2 &&
        roi >= 100
    ) {

        return {

            title: "Good Campaign",

            description:
                "Your campaign is generating positive returns, but there is room for optimization.",

            status: "GOOD",

            className: "good"

        };

    }


    return {

        title: "Needs Improvement",

        description:
            "Your campaign needs optimization to improve engagement and return on investment.",

        status: "NEEDS IMPROVEMENT",

        className: "poor"

    };

}


/* =========================================
   SMART RECOMMENDATIONS
========================================= */

function generateRecommendation(
    ctr,
    conversionRate,
    roas,
    roi,
    cpc
) {


    /* Very low CTR */

    if (ctr < 1) {

        return (
            "Your CTR is low. Improve your ad headline, " +
            "creative, targeting and call-to-action to attract more clicks."
        );

    }


    /* Low conversion rate */

    if (conversionRate < 2) {

        return (
            "Your click-through rate is acceptable, but your " +
            "conversion rate is low. Consider improving your landing page, " +
            "offer and call-to-action."
        );

    }


    /* Low ROAS */

    if (roas < 2) {

        return (
            "Your ROAS is below 2x. Review your audience targeting, " +
            "ad creatives and campaign budget allocation."
        );

    }


    /* High CPC */

    if (cpc > 2) {

        return (
            "Your CPC is relatively high. Test different audiences, " +
            "creative variations and bidding strategies to reduce click costs."
        );

    }


    /* High performing */

    if (roi >= 200) {

        return (
            "Excellent performance! Consider scaling the campaign " +
            "gradually while monitoring your conversion rate and acquisition cost."
        );

    }


    /* Default */

    return (
        "Your campaign is performing reasonably well. " +
        "Continue A/B testing your creatives, audiences and landing pages."
    );

}


/* =========================================
   LOCAL STORAGE
========================================= */

function getCampaigns() {

    const campaigns =
        localStorage.getItem("campaignIQHistory");


    if (!campaigns) {

        return [];

    }


    try {

        return JSON.parse(campaigns);

    } catch (error) {

        return [];

    }

}


function saveCampaign(campaign) {

    const campaigns =
        getCampaigns();


    campaigns.unshift(campaign);


    /*
        Keep only the latest 10 campaigns
    */

    const latestCampaigns =
        campaigns.slice(0, 10);


    localStorage.setItem(
        "campaignIQHistory",
        JSON.stringify(latestCampaigns)
    );

}


/* =========================================
   DISPLAY HISTORY
========================================= */

function displayHistory() {

    const campaigns =
        getCampaigns();


    if (campaigns.length === 0) {

        historyTable.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    class="empty-history"
                >
                    No campaigns analyzed yet.
                </td>

            </tr>

        `;

        return;

    }


    historyTable.innerHTML = "";


    campaigns.forEach(campaign => {

        const row =
            document.createElement("tr");


        let statusClass = "poor";


        if (campaign.status === "EXCELLENT") {

            statusClass = "excellent";

        } else if (campaign.status === "GOOD") {

            statusClass = "good";

        }


        row.innerHTML = `

            <td>
                ${escapeHTML(campaign.name)}
            </td>

            <td>
                ${campaign.ctr.toFixed(2)}%
            </td>

            <td>
                $${campaign.cpc.toFixed(2)}
            </td>

            <td>
                ${campaign.conversionRate.toFixed(2)}%
            </td>

            <td>
                ${campaign.roas.toFixed(2)}x
            </td>

            <td>
                ${campaign.roi.toFixed(2)}%
            </td>

            <td>

                <span
                    class="table-status ${statusClass}"
                >
                    ${campaign.status}
                </span>

            </td>

        `;


        historyTable.appendChild(row);

    });

}


/* =========================================
   HTML SECURITY
========================================= */

function escapeHTML(value) {

    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================
   CLEAR HISTORY
========================================= */

clearHistory.addEventListener(
    "click",
    function () {

        const campaigns =
            getCampaigns();


        if (campaigns.length === 0) {

            alert("There is no campaign history to clear.");

            return;

        }


        const confirmDelete =
            confirm(
                "Are you sure you want to delete all campaign history?"
            );


        if (!confirmDelete) {

            return;

        }


        localStorage.removeItem(
            "campaignIQHistory"
        );


        displayHistory();

    }
);


/* =========================================
   LOAD EXAMPLE
========================================= */

loadExample.addEventListener(
    "click",
    function () {

        campaignNameInput.value =
            "Summer Sale Campaign";

        adSpendInput.value =
            500;

        impressionsInput.value =
            50000;

        clicksInput.value =
            2500;

        leadsInput.value =
            150;

        conversionsInput.value =
            35;

        revenueInput.value =
            2000;

    }
);


/* =========================================
   FORM RESET
========================================= */

campaignForm.addEventListener(
    "reset",
    function () {

        setTimeout(() => {

            resultCampaign.textContent =
                "Analyze a campaign to see your results.";

            ctrResult.textContent =
                "0.00%";

            cpcResult.textContent =
                "$0.00";

            conversionResult.textContent =
                "0.00%";

            cpaResult.textContent =
                "$0.00";

            roasResult.textContent =
                "0.00x";

            roiResult.textContent =
                "0.00%";


            performanceTitle.textContent =
                "Waiting for Analysis";


            performanceDescription.textContent =
                "Enter your campaign data above to receive a performance evaluation.";


            performanceBadge.textContent =
                "—";


            performanceBadge.className =
                "performance-badge neutral";


            recommendationText.textContent =
                "Your personalized marketing recommendation will appear here after analysis.";

        }, 0);

    }
);


/* =========================================
   DARK MODE
========================================= */

function loadTheme() {

    const savedTheme =
        localStorage.getItem("campaignIQTheme");


    if (savedTheme === "dark") {

        document.body.classList.add("dark");

        themeToggle.textContent = "☀️";

    } else {

        themeToggle.textContent = "🌙";

    }

}


themeToggle.addEventListener(
    "click",
    function () {

        document.body.classList.toggle("dark");


        if (
            document.body.classList.contains("dark")
        ) {

            localStorage.setItem(
                "campaignIQTheme",
                "dark"
            );

            themeToggle.textContent =
                "☀️";

        } else {

            localStorage.setItem(
                "campaignIQTheme",
                "light"
            );

            themeToggle.textContent =
                "🌙";

        }

    }
);


/* =========================================
   BACK TO TOP
========================================= */

window.addEventListener(
    "scroll",
    function () {

        if (window.scrollY > 400) {

            topButton.style.display =
                "block";

        } else {

            topButton.style.display =
                "none";

        }

    }
);


topButton.addEventListener(
    "click",
    function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


/* =========================================
   INITIALIZE
========================================= */

loadTheme();

displayHistory();