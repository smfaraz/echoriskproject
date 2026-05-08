window.addEventListener('DOMContentLoaded', function() {
    'use strict';

    let whatIfChart = null;

    const elements = {
        msmeForm: document.getElementById('msme-form'),
        msmeName: document.getElementById('msmeName'),
        industry: document.getElementById('industry'),
        currentAssets: document.getElementById('currentAssets'),
        cashBalance: document.getElementById('cashBalance'),
        inventory: document.getElementById('inventory'),
        currentLiabilities: document.getElementById('currentLiabilities'),
        totalLiabilities: document.getElementById('totalLiabilities'),
        totalEquity: document.getElementById('totalEquity'),
        totalRevenue: document.getElementById('totalRevenue'),
        netIncome: document.getElementById('netIncome'),
        monthlyOperatingExpenses: document.getElementById('monthlyOperatingExpenses'),
        monthlyDebtPayments: document.getElementById('monthlyDebtPayments'),
        revenueGrowth: document.getElementById('revenueGrowth'),
        businessAge: document.getElementById('businessAge'),
        marketSentiment: document.getElementById('marketSentiment'),
        sentimentValue: document.getElementById('sentimentValue'),
        formError: document.getElementById('formError'),
        analyzeBtn: document.querySelector('.btn-analyze'),
        analysisResults: document.getElementById('analysis-results'),
        predictionText: document.getElementById('predictionText'),
        summaryText: document.getElementById('summaryText'),
        riskScoreValue: document.getElementById('riskScoreValue'),
        currentRatioValue: document.getElementById('currentRatioValue'),
        currentRatioStatus: document.getElementById('currentRatioStatus'),
        quickRatioValue: document.getElementById('quickRatioValue'),
        quickRatioStatus: document.getElementById('quickRatioStatus'),
        debtEquityValue: document.getElementById('debtEquityValue'),
        debtEquityStatus: document.getElementById('debtEquityStatus'),
        profitMarginValue: document.getElementById('profitMarginValue'),
        profitMarginStatus: document.getElementById('profitMarginStatus'),
        cashRunwayValue: document.getElementById('cashRunwayValue'),
        cashRunwayStatus: document.getElementById('cashRunwayStatus'),
        debtCoverageValue: document.getElementById('debtCoverageValue'),
        debtCoverageStatus: document.getElementById('debtCoverageStatus'),
        breakEvenRevenueValue: document.getElementById('breakEvenRevenueValue'),
        breakEvenStatus: document.getElementById('breakEvenStatus'),
        growthSignalValue: document.getElementById('growthSignalValue'),
        growthSignalStatus: document.getElementById('growthSignalStatus'),
        insightsList: document.getElementById('insightsList'),
        recommendationsList: document.getElementById('recommendationsList'),
        savePdfBtn: document.getElementById('savePdfBtn'),
        downloadReportBtn: document.getElementById('downloadReportBtn'),
        getAiInsightsBtn: document.getElementById('getAiInsightsBtn'),
        whatIfFeature: document.getElementById('whatIfFeature'),
        whatIfChart: document.getElementById('whatIfChart'),
        mainNav: document.getElementById('main-nav'),
        mobileNavToggle: document.querySelector('.mobile-nav-toggle'),
        mobileNavClose: document.querySelector('.mobile-nav-close')
    };

    const industryBenchmarks = {
        manufacturing: { grossMargin: 0.28, currentRatio: 1.6 },
        retail: { grossMargin: 0.22, currentRatio: 1.4 },
        services: { grossMargin: 0.45, currentRatio: 1.3 },
        trading: { grossMargin: 0.18, currentRatio: 1.35 },
        other: { grossMargin: 0.30, currentRatio: 1.5 }
    };

    function setupMobileNavigation() {
        if (!elements.mobileNavToggle || !elements.mainNav || !elements.mobileNavClose) return;

        const navLinks = elements.mainNav.querySelectorAll('a');

        elements.mobileNavToggle.addEventListener('click', () => {
            elements.mainNav.classList.add('nav-open');
        });

        elements.mobileNavClose.addEventListener('click', () => {
            elements.mainNav.classList.remove('nav-open');
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => elements.mainNav.classList.remove('nav-open'));
        });
    }

    function readNumber(field) {
        return Number.parseFloat(field.value);
    }

    function collectInputData() {
        return {
            name: elements.msmeName.value.trim(),
            industry: elements.industry.value,
            currentAssets: readNumber(elements.currentAssets),
            cashBalance: readNumber(elements.cashBalance),
            inventory: readNumber(elements.inventory),
            currentLiabilities: readNumber(elements.currentLiabilities),
            totalLiabilities: readNumber(elements.totalLiabilities),
            totalEquity: readNumber(elements.totalEquity),
            totalRevenue: readNumber(elements.totalRevenue),
            netIncome: readNumber(elements.netIncome),
            monthlyOperatingExpenses: readNumber(elements.monthlyOperatingExpenses),
            monthlyDebtPayments: readNumber(elements.monthlyDebtPayments),
            revenueGrowth: readNumber(elements.revenueGrowth),
            businessAge: readNumber(elements.businessAge),
            marketSentiment: readNumber(elements.marketSentiment)
        };
    }

    function validateInputs(data) {
        const errors = [];

        if (!data.name) errors.push('Enter the MSME name.');
        if (data.totalRevenue <= 0) errors.push('Annual revenue must be greater than 0.');
        if (data.currentAssets < 0 || data.cashBalance < 0 || data.inventory < 0) errors.push('Asset values cannot be negative.');
        if (data.currentLiabilities < 0 || data.totalLiabilities < 0 || data.monthlyDebtPayments < 0) errors.push('Liability and debt payment values cannot be negative.');
        if (data.monthlyOperatingExpenses < 0) errors.push('Monthly operating expenses cannot be negative.');
        if (data.businessAge < 0) errors.push('Business age cannot be negative.');
        if (data.inventory > data.currentAssets) errors.push('Inventory should not be greater than current assets.');
        if (data.cashBalance > data.currentAssets) errors.push('Cash balance should not be greater than current assets.');

        const numericFields = Object.entries(data).filter(([key]) => key !== 'name' && key !== 'industry');
        if (numericFields.some(([, value]) => Number.isNaN(value))) {
            errors.push('Fill all numeric fields with valid numbers.');
        }

        return errors;
    }

    function safeDivide(numerator, denominator) {
        if (denominator === 0) return 0;
        return numerator / denominator;
    }

    function calculateMetrics(data) {
        const monthlyRevenue = data.totalRevenue / 12;
        const monthlyNetIncome = data.netIncome / 12;
        const monthlyCashBurn = Math.max(data.monthlyOperatingExpenses + data.monthlyDebtPayments - monthlyRevenue, 0);
        const cashRunway = monthlyCashBurn > 0 ? data.cashBalance / monthlyCashBurn : Infinity;
        const quickAssets = Math.max(data.currentAssets - data.inventory, 0);
        const benchmark = industryBenchmarks[data.industry] || industryBenchmarks.other;
        const contributionMargin = Math.max(benchmark.grossMargin, 0.05);

        return {
            currentRatio: safeDivide(data.currentAssets, data.currentLiabilities),
            quickRatio: safeDivide(quickAssets, data.currentLiabilities),
            debtToEquity: safeDivide(data.totalLiabilities, data.totalEquity),
            profitMargin: safeDivide(data.netIncome, data.totalRevenue),
            cashRunway,
            debtCoverage: data.monthlyDebtPayments > 0 ? monthlyRevenue / data.monthlyDebtPayments : Infinity,
            breakEvenRevenue: (data.monthlyOperatingExpenses + data.monthlyDebtPayments) / contributionMargin,
            revenueGrowth: data.revenueGrowth / 100,
            monthlyRevenue,
            monthlyNetIncome,
            monthlyCashBurn,
            businessAge: data.businessAge,
            sentiment: data.marketSentiment,
            benchmarkCurrentRatio: benchmark.currentRatio
        };
    }

    function riskContribution(value, ranges) {
        if (value <= ranges.good) return 0;
        if (value >= ranges.bad) return 1;
        return (value - ranges.good) / (ranges.bad - ranges.good);
    }

    function inverseRiskContribution(value, ranges) {
        if (value >= ranges.good) return 0;
        if (value <= ranges.bad) return 1;
        return (ranges.good - value) / (ranges.good - ranges.bad);
    }

    function calculateRisk(metrics) {
        const components = {
            liquidity: inverseRiskContribution(metrics.currentRatio, { good: 1.5, bad: 0.8 }) * 18,
            quickLiquidity: inverseRiskContribution(metrics.quickRatio, { good: 1.0, bad: 0.45 }) * 12,
            leverage: riskContribution(metrics.debtToEquity, { good: 1.2, bad: 3.0 }) * 18,
            margin: inverseRiskContribution(metrics.profitMargin, { good: 0.10, bad: -0.05 }) * 16,
            runway: inverseRiskContribution(Math.min(metrics.cashRunway, 24), { good: 6, bad: 1 }) * 14,
            debtService: inverseRiskContribution(metrics.debtCoverage, { good: 3, bad: 1 }) * 10,
            growth: inverseRiskContribution(metrics.revenueGrowth, { good: 0.10, bad: -0.10 }) * 7,
            maturity: inverseRiskContribution(metrics.businessAge, { good: 5, bad: 1 }) * 3,
            sentiment: inverseRiskContribution(metrics.sentiment, { good: 0.45, bad: -0.45 }) * 2
        };

        const score = Math.round(Math.min(100, Math.max(0, Object.values(components).reduce((sum, value) => sum + value, 0))));
        let level = 'Low Risk';
        let statusClass = 'low-risk';

        if (score >= 70) {
            level = 'High Risk';
            statusClass = 'high-risk';
        } else if (score >= 40) {
            level = 'Moderate Risk';
            statusClass = 'moderate-risk';
        }

        return { score, level, statusClass, components };
    }

    function classifyMetric(metric, value) {
        const rules = {
            currentRatio: [
                { test: value >= 1.5, label: 'Healthy', className: 'good' },
                { test: value >= 1.0, label: 'Watch', className: 'watch' },
                { test: true, label: 'Tight', className: 'bad' }
            ],
            quickRatio: [
                { test: value >= 1.0, label: 'Healthy', className: 'good' },
                { test: value >= 0.6, label: 'Watch', className: 'watch' },
                { test: true, label: 'Weak', className: 'bad' }
            ],
            debtToEquity: [
                { test: value <= 1.2, label: 'Controlled', className: 'good' },
                { test: value <= 2.5, label: 'Elevated', className: 'watch' },
                { test: true, label: 'High', className: 'bad' }
            ],
            profitMargin: [
                { test: value >= 0.10, label: 'Strong', className: 'good' },
                { test: value >= 0.03, label: 'Thin', className: 'watch' },
                { test: true, label: 'Pressure', className: 'bad' }
            ],
            cashRunway: [
                { test: value === Infinity || value >= 6, label: 'Comfortable', className: 'good' },
                { test: value >= 3, label: 'Limited', className: 'watch' },
                { test: true, label: 'Urgent', className: 'bad' }
            ],
            debtCoverage: [
                { test: value >= 3, label: 'Comfortable', className: 'good' },
                { test: value >= 1.5, label: 'Manageable', className: 'watch' },
                { test: true, label: 'Strained', className: 'bad' }
            ],
            breakEven: [
                { test: value <= 0.75, label: 'Below revenue', className: 'good' },
                { test: value <= 1, label: 'Near revenue', className: 'watch' },
                { test: true, label: 'Above revenue', className: 'bad' }
            ],
            growth: [
                { test: value >= 0.10, label: 'Expanding', className: 'good' },
                { test: value >= 0, label: 'Stable', className: 'watch' },
                { test: true, label: 'Contracting', className: 'bad' }
            ]
        };

        return rules[metric].find((rule) => rule.test);
    }

    function formatMoney(value) {
        if (!Number.isFinite(value)) return 'No shortfall';
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(value);
    }

    function formatPercent(value) {
        return `${(value * 100).toFixed(1)}%`;
    }

    function formatRatio(value) {
        if (!Number.isFinite(value)) return 'No limit';
        return value.toFixed(2);
    }

    function generateInsights(data, metrics, risk) {
        const strongest = Object.entries(risk.components).sort((a, b) => b[1] - a[1])[0][0];
        const insightLabels = {
            liquidity: 'Current assets are low relative to short-term obligations.',
            quickLiquidity: 'A large share of working capital is tied up outside quick assets.',
            leverage: 'Debt load is the biggest pressure point in this profile.',
            margin: 'Profitability is the main weakness in the current data.',
            runway: 'Cash runway is the most urgent area to stabilize.',
            debtService: 'Monthly debt payments are heavy relative to revenue.',
            growth: 'Revenue trend is weighing on the risk score.',
            maturity: 'The business is still early-stage and has less operating history.',
            sentiment: 'Market sentiment is a smaller but negative signal.'
        };

        const insights = [
            `${data.name} is classified as ${risk.level.toLowerCase()} with a calculated score of ${risk.score}/100.`,
            insightLabels[strongest],
            `The business generates ${formatMoney(metrics.monthlyRevenue)} in average monthly revenue and ${formatMoney(metrics.monthlyNetIncome)} in average monthly net income.`
        ];

        if (metrics.cashRunway === Infinity) {
            insights.push('Monthly revenue currently covers operating expenses and debt payments, so no cash burn is detected.');
        } else {
            insights.push(`Estimated cash runway is ${metrics.cashRunway.toFixed(1)} months at the current monthly cash shortfall.`);
        }

        if (metrics.breakEvenRevenue > metrics.monthlyRevenue) {
            insights.push(`Estimated monthly break-even revenue is ${formatMoney(metrics.breakEvenRevenue)}, which is above current monthly revenue.`);
        } else {
            insights.push('Current monthly revenue is above estimated break-even revenue.');
        }

        return insights;
    }

    function generateRecommendations(metrics, risk) {
        const recommendations = [];

        if (metrics.currentRatio < 1.2) {
            recommendations.push('Improve liquidity by collecting receivables faster, reducing excess short-term stock, or renegotiating payable timelines.');
        }

        if (metrics.quickRatio < 0.75) {
            recommendations.push('Increase quick assets by converting slow inventory into cash and keeping a minimum cash reserve for urgent payments.');
        }

        if (metrics.debtToEquity > 2) {
            recommendations.push('Reduce leverage through staged debt repayment, lower-cost refinancing, or adding owner/investor capital.');
        }

        if (metrics.profitMargin < 0.05) {
            recommendations.push('Review pricing, gross margins, and high-cost expense lines because profitability is too thin for shock absorption.');
        }

        if (metrics.cashRunway !== Infinity && metrics.cashRunway < 3) {
            recommendations.push('Build an immediate 90-day cash plan covering payroll, supplier dues, loan payments, and expected collections.');
        }

        if (metrics.debtCoverage < 1.5) {
            recommendations.push('Lower monthly debt pressure before taking new borrowing; prioritize restructuring payments that strain monthly revenue.');
        }

        if (metrics.revenueGrowth < 0) {
            recommendations.push('Focus on retention, repeat sales, and near-term pipeline recovery because revenue is contracting.');
        }

        if (risk.score < 40) {
            recommendations.push('Maintain monthly ratio tracking and use the current position to plan controlled growth.');
        } else if (risk.score < 70) {
            recommendations.push('Treat this as a watchlist case: review cash flow weekly and resolve the top two weak indicators first.');
        } else {
            recommendations.push('Treat this as a high-priority case: freeze nonessential spending and seek financial restructuring advice.');
        }

        return recommendations;
    }

    function setStatus(element, status) {
        element.textContent = status.label;
        element.className = status.className;
    }

    function renderList(listElement, items) {
        listElement.innerHTML = '';
        items.forEach((item) => {
            const li = document.createElement('li');
            li.textContent = item;
            listElement.appendChild(li);
        });
    }

    function renderResults(data, metrics, risk) {
        elements.analysisResults.hidden = false;
        elements.predictionText.textContent = risk.level;
        elements.predictionText.className = `prediction-text ${risk.statusClass}`;
        elements.riskScoreValue.textContent = `${risk.score}/100`;
        elements.summaryText.textContent = `${data.name} shows ${risk.level.toLowerCase()} based on liquidity, leverage, profitability, cash runway, growth, and market sentiment.`;

        elements.currentRatioValue.textContent = formatRatio(metrics.currentRatio);
        setStatus(elements.currentRatioStatus, classifyMetric('currentRatio', metrics.currentRatio));

        elements.quickRatioValue.textContent = formatRatio(metrics.quickRatio);
        setStatus(elements.quickRatioStatus, classifyMetric('quickRatio', metrics.quickRatio));

        elements.debtEquityValue.textContent = formatRatio(metrics.debtToEquity);
        setStatus(elements.debtEquityStatus, classifyMetric('debtToEquity', metrics.debtToEquity));

        elements.profitMarginValue.textContent = formatPercent(metrics.profitMargin);
        setStatus(elements.profitMarginStatus, classifyMetric('profitMargin', metrics.profitMargin));

        elements.cashRunwayValue.textContent = metrics.cashRunway === Infinity ? 'No burn' : `${metrics.cashRunway.toFixed(1)} mo`;
        setStatus(elements.cashRunwayStatus, classifyMetric('cashRunway', metrics.cashRunway));

        elements.debtCoverageValue.textContent = metrics.debtCoverage === Infinity ? 'No debt' : `${formatRatio(metrics.debtCoverage)}x`;
        setStatus(elements.debtCoverageStatus, classifyMetric('debtCoverage', metrics.debtCoverage));

        elements.breakEvenRevenueValue.textContent = formatMoney(metrics.breakEvenRevenue);
        setStatus(elements.breakEvenStatus, classifyMetric('breakEven', metrics.breakEvenRevenue / metrics.monthlyRevenue));

        elements.growthSignalValue.textContent = formatPercent(metrics.revenueGrowth);
        setStatus(elements.growthSignalStatus, classifyMetric('growth', metrics.revenueGrowth));

        renderList(elements.insightsList, generateInsights(data, metrics, risk));
        renderList(elements.recommendationsList, generateRecommendations(metrics, risk));
        updateWhatIfChart(metrics, elements.whatIfFeature.value);
        elements.analysisResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function simulateRisk(baseMetrics, feature, value) {
        const metrics = { ...baseMetrics };

        if (feature === 'current_ratio') metrics.currentRatio = value;
        if (feature === 'debt_to_equity') metrics.debtToEquity = value;
        if (feature === 'profit_margin') metrics.profitMargin = value;
        if (feature === 'cash_runway') metrics.cashRunway = value;
        if (feature === 'revenue_growth') metrics.revenueGrowth = value / 100;

        return calculateRisk(metrics).score;
    }

    function updateWhatIfChart(baseMetrics, selectedFeature) {
        if (!elements.whatIfChart) return;

        const configs = {
            current_ratio: { min: 0.5, max: 3, step: 0.1, label: 'Current Ratio' },
            debt_to_equity: { min: 0, max: 4, step: 0.2, label: 'Debt-Equity' },
            profit_margin: { min: -15, max: 30, step: 2.5, label: 'Profit Margin (%)' },
            cash_runway: { min: 0, max: 12, step: 0.5, label: 'Cash Runway (months)' },
            revenue_growth: { min: -25, max: 35, step: 2.5, label: 'Revenue Growth (%)' }
        };
        const config = configs[selectedFeature];
        const labels = [];
        const scores = [];

        for (let value = config.min; value <= config.max + 0.0001; value += config.step) {
            labels.push(Number(value.toFixed(2)));
            scores.push(simulateRisk(baseMetrics, selectedFeature, value));
        }

        if (typeof Chart === 'undefined') {
            drawCanvasFallback(elements.whatIfChart, labels, scores, config.label);
            return;
        }

        if (whatIfChart) {
            whatIfChart.destroy();
        }

        whatIfChart = new Chart(elements.whatIfChart.getContext('2d'), {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Risk Score',
                    data: scores,
                    borderColor: '#ff6b35',
                    backgroundColor: 'rgba(255, 107, 53, 0.15)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.35,
                    pointRadius: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: `${config.label} impact on risk score`,
                        color: '#f0f6fc',
                        font: { family: 'Poppins', size: 16, weight: 'bold' }
                    },
                    legend: {
                        labels: { color: '#f0f6fc', font: { family: 'Poppins' } }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { color: '#a0a8b1' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    x: {
                        ticks: { color: '#a0a8b1', maxTicksLimit: 10 },
                        grid: { color: 'rgba(255, 255, 255, 0.08)' }
                    }
                }
            }
        });
    }

    function drawCanvasFallback(canvas, labels, scores, title) {
        const container = canvas.parentElement;
        const width = Math.max(container?.clientWidth || 640, 320);
        const height = Math.max(container?.clientHeight || 320, 260);
        const scale = window.devicePixelRatio || 1;
        const padding = 48;
        const ctx = canvas.getContext('2d');

        canvas.width = width * scale;
        canvas.height = height * scale;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.clearRect(0, 0, width, height);

        ctx.fillStyle = '#f0f6fc';
        ctx.font = '600 15px Poppins, Arial, sans-serif';
        ctx.fillText(`${title} impact on risk score`, padding, 26);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i += 1) {
            const y = padding + ((height - padding * 2) * i / 4);
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();

            ctx.fillStyle = '#a0a8b1';
            ctx.font = '12px Poppins, Arial, sans-serif';
            ctx.fillText(String(100 - i * 25), 14, y + 4);
        }

        ctx.strokeStyle = '#ff6b35';
        ctx.lineWidth = 3;
        ctx.beginPath();
        scores.forEach((score, index) => {
            const x = padding + ((width - padding * 2) * index / Math.max(scores.length - 1, 1));
            const y = height - padding - ((height - padding * 2) * score / 100);
            if (index === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        ctx.fillStyle = '#a0a8b1';
        ctx.font = '12px Poppins, Arial, sans-serif';
        ctx.fillText(String(labels[0]), padding, height - 16);
        ctx.fillText(String(labels[labels.length - 1]), width - padding - 30, height - 16);
    }

    let lastAnalysis = null;
    let lastMetrics = null;

    function runAnalysis() {
        const data = collectInputData();
        const errors = validateInputs(data);

        elements.formError.textContent = errors.join(' ');
        if (errors.length > 0) return;

        lastMetrics = calculateMetrics(data);
        lastAnalysis = {
            data,
            metrics: lastMetrics,
            risk: calculateRisk(lastMetrics)
        };
        renderResults(lastAnalysis.data, lastAnalysis.metrics, lastAnalysis.risk);
    }

    if (elements.msmeForm) {
        elements.msmeForm.addEventListener('submit', (event) => {
            event.preventDefault();
            runAnalysis();
        });
    }

    if (elements.whatIfFeature) {
        elements.whatIfFeature.addEventListener('change', function() {
            if (lastMetrics) updateWhatIfChart(lastMetrics, this.value);
        });
    }

    if (elements.savePdfBtn) {
        elements.savePdfBtn.addEventListener('click', function() {
            if (!lastAnalysis) runAnalysis();
            window.print();
        });
    }

    if (elements.downloadReportBtn) {
        elements.downloadReportBtn.addEventListener('click', function() {
            if (!lastAnalysis) runAnalysis();
            if (lastAnalysis) downloadHtmlReport(lastAnalysis);
        });
    }

    if (elements.getAiInsightsBtn) {
        elements.getAiInsightsBtn.addEventListener('click', async () => {
            if (!lastAnalysis) runAnalysis();
            if (!lastAnalysis) return;

            let apiKey = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GEMINI_API_KEY) || localStorage.getItem('gemini_api_key');
            if (!apiKey) {
                apiKey = prompt('Enter your Google Gemini API Key for advanced AI insights (Stored locally only):');
                if (apiKey) {
                    localStorage.setItem('gemini_api_key', apiKey);
                } else {
                    return;
                }
            }
            
            try {
                const originalHtml = elements.getAiInsightsBtn.innerHTML;
                elements.getAiInsightsBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
                elements.getAiInsightsBtn.disabled = true;
                
                await fetchAiInsights(apiKey, lastAnalysis.data, lastAnalysis.metrics, lastAnalysis.risk);
                
                elements.getAiInsightsBtn.innerHTML = '<i class="fas fa-check"></i> AI Analysis Complete';
                setTimeout(() => {
                    elements.getAiInsightsBtn.innerHTML = originalHtml;
                    elements.getAiInsightsBtn.disabled = false;
                }, 3000);
            } catch (error) {
                alert('AI Analysis failed. Check your API key or network connection. Error: ' + error.message);
                if(error.message.includes('API key') || error.message.includes('400') || error.message.includes('403')) {
                    localStorage.removeItem('gemini_api_key');
                }
                elements.getAiInsightsBtn.innerHTML = '<i class="fas fa-brain"></i> AI Deep Analysis';
                elements.getAiInsightsBtn.disabled = false;
            }
        });
    }

    async function fetchAiInsights(apiKey, data, metrics, risk) {
        const promptText = `
        Act as an expert financial risk analyst for MSMEs. Analyze the following business data and provide deep, actionable insights and recommendations.
        Business Name: ${data.name}
        Industry: ${data.industry}
        Annual Revenue: INR ${data.totalRevenue}
        Current Ratio: ${metrics.currentRatio.toFixed(2)}
        Quick Ratio: ${metrics.quickRatio.toFixed(2)}
        Debt to Equity: ${metrics.debtToEquity.toFixed(2)}
        Profit Margin: ${(metrics.profitMargin * 100).toFixed(1)}%
        Cash Runway: ${metrics.cashRunway === Infinity ? 'Infinite' : metrics.cashRunway.toFixed(1) + ' months'}
        Risk Score: ${risk.score}/100 (${risk.level})
        
        Provide your response in strict JSON format with exactly two arrays of strings:
        {
          "insights": ["Insight 1", "Insight 2", ...],
          "recommendations": ["Recommendation 1", "Recommendation 2", ...]
        }
        Keep the insights and recommendations highly specific to the numbers provided. Limit to 3-5 items per array. Do not include markdown blocks or any text outside the JSON object.
        `;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: promptText }] }],
                generationConfig: {
                    responseMimeType: "application/json"
                }
            })
        });

        if (!response.ok) {
            throw new Error(`API returned ${response.status}`);
        }

        const json = await response.json();
        const textResponse = json.candidates[0].content.parts[0].text;
        let parsed;
        try {
            parsed = JSON.parse(textResponse);
        } catch(e) {
            // attempt to clean markdown if Gemini still sends it
            const cleaned = textResponse.replace(/\`\`\`json/g, '').replace(/\`\`\`/g, '').trim();
            parsed = JSON.parse(cleaned);
        }

        if (parsed.insights && parsed.insights.length > 0) {
            renderList(elements.insightsList, parsed.insights);
        }
        if (parsed.recommendations && parsed.recommendations.length > 0) {
            renderList(elements.recommendationsList, parsed.recommendations);
        }
    }

    if (elements.marketSentiment && elements.sentimentValue) {
        elements.marketSentiment.addEventListener('input', function() {
            elements.sentimentValue.textContent = Number.parseFloat(this.value).toFixed(2);
        });
        elements.sentimentValue.textContent = Number.parseFloat(elements.marketSentiment.value).toFixed(2);
    }

    if (elements.msmeForm) {
        runAnalysis();
    }

    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    setupMobileNavigation();

    function downloadHtmlReport(analysis) {
        const reportHtml = buildReportHtml(analysis);
        const blob = new Blob([reportHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const fileName = `${slugify(analysis.data.name)}-echo-risk-report.html`;

        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }

    function buildReportHtml({ data, metrics, risk }) {
        const generatedAt = new Date().toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });
        const indicators = [
            ['Current Ratio', formatRatio(metrics.currentRatio), classifyMetric('currentRatio', metrics.currentRatio).label],
            ['Quick Ratio', formatRatio(metrics.quickRatio), classifyMetric('quickRatio', metrics.quickRatio).label],
            ['Debt-Equity', formatRatio(metrics.debtToEquity), classifyMetric('debtToEquity', metrics.debtToEquity).label],
            ['Profit Margin', formatPercent(metrics.profitMargin), classifyMetric('profitMargin', metrics.profitMargin).label],
            ['Cash Runway', metrics.cashRunway === Infinity ? 'No burn' : `${metrics.cashRunway.toFixed(1)} months`, classifyMetric('cashRunway', metrics.cashRunway).label],
            ['Debt Coverage', metrics.debtCoverage === Infinity ? 'No debt' : `${formatRatio(metrics.debtCoverage)}x`, classifyMetric('debtCoverage', metrics.debtCoverage).label],
            ['Break-even Revenue', formatMoney(metrics.breakEvenRevenue), classifyMetric('breakEven', metrics.breakEvenRevenue / metrics.monthlyRevenue).label],
            ['Growth Signal', formatPercent(metrics.revenueGrowth), classifyMetric('growth', metrics.revenueGrowth).label]
        ];
        const insights = generateInsights(data, metrics, risk);
        const recommendations = generateRecommendations(metrics, risk);

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EchoRisk Report - ${escapeHtml(data.name)}</title>
    <style>
        body { font-family: Arial, sans-serif; color: #17202a; margin: 36px; line-height: 1.5; }
        header { border-bottom: 3px solid #ff6b35; margin-bottom: 24px; padding-bottom: 16px; }
        h1 { margin: 0 0 8px; color: #0d1117; }
        h2 { margin-top: 28px; color: #0d1117; }
        .muted { color: #5f6b7a; }
        .score { display: inline-block; margin-top: 12px; padding: 14px 18px; border: 1px solid #e2e8f0; border-radius: 10px; background: #fff7f3; }
        .score strong { color: #ff6b35; font-size: 24px; }
        table { width: 100%; border-collapse: collapse; margin-top: 12px; }
        th, td { border: 1px solid #d7dde5; padding: 10px; text-align: left; }
        th { background: #f6f8fb; }
        li { margin-bottom: 8px; }
        footer { margin-top: 32px; color: #5f6b7a; font-size: 12px; }
        @media print { body { margin: 20px; } }
    </style>
</head>
<body>
    <header>
        <h1>EchoRisk MSME Risk Analysis Report</h1>
        <div class="muted">Generated ${escapeHtml(generatedAt)}. This report was created locally in the browser and is not stored by the website.</div>
        <div class="score">
            <div>${escapeHtml(data.name)} - ${escapeHtml(capitalize(data.industry))}</div>
            <strong>${escapeHtml(risk.level)} (${risk.score}/100)</strong>
        </div>
    </header>

    <h2>Summary</h2>
    <p>${escapeHtml(data.name)} shows ${escapeHtml(risk.level.toLowerCase())} based on liquidity, leverage, profitability, cash runway, growth, and market sentiment.</p>

    <h2>Key Indicators</h2>
    <table>
        <thead>
            <tr><th>Indicator</th><th>Value</th><th>Status</th></tr>
        </thead>
        <tbody>
            ${indicators.map(([label, value, status]) => `<tr><td>${escapeHtml(label)}</td><td>${escapeHtml(value)}</td><td>${escapeHtml(status)}</td></tr>`).join('')}
        </tbody>
    </table>

    <h2>Calculated Insights</h2>
    <ul>${insights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>

    <h2>Recommended Actions</h2>
    <ul>${recommendations.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>

    <footer>EchoRisk static analysis report. Figures are estimates based only on the inputs entered in the tool.</footer>
</body>
</html>`;
    }

    function slugify(value) {
        return String(value || 'msme')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '') || 'msme';
    }

    function capitalize(value) {
        const text = String(value || '');
        return text.charAt(0).toUpperCase() + text.slice(1);
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
});
