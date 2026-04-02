// Alberta Crime & Justice Intelligence Dashboard
// Data: Statistics Canada Tables 35-10-0026-01, 35-10-0177-01
//       Alberta Justice Public's Right to Know Report 2022/23

'use strict';

// ── Shared chart defaults ──────────────────────────────────────────────────

Chart.defaults.color = '#8a9bb0';
Chart.defaults.font.family = "'IBM Plex Sans', sans-serif";
Chart.defaults.font.size = 11;

const GRID_COLOR = 'rgba(255,255,255,0.05)';
const TICK_COLOR = '#566577';
const ACCENT_BLUE = '#003DA5';

// ── Utility: end-of-line annotation plugin ────────────────────────────────
// Draws a label at the rightmost data point of each dataset that has
// a non-empty `label` property and `annotateEnd: true` in dataset config.

const endLabelPlugin = {
  id: 'endLabel',
  afterDatasetsDraw(chart) {
    const ctx = chart.ctx;
    chart.data.datasets.forEach((ds, i) => {
      if (!ds.annotateEnd) return;
      const meta = chart.getDatasetMeta(i);
      const points = meta.data;
      if (!points || points.length === 0) return;
      const last = points[points.length - 1];
      const x = last.x + 6;
      const y = last.y;
      ctx.save();
      ctx.font = `600 10px 'IBM Plex Mono', monospace`;
      ctx.fillStyle = ds.borderColor || '#ffffff';
      ctx.textBaseline = 'middle';
      ctx.fillText(ds.label, x, y);
      ctx.restore();
    });
  }
};

Chart.register(endLabelPlugin);

// ── 1. Crime Severity Index ────────────────────────────────────────────────
// Source: Statistics Canada Table 35-10-0026-01
// Statistic: Crime Severity Index (CSI), all crimes

const csiYears = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];

const csiData = {
  Alberta:  [89.1,  90.3,  95.7, 100.2, 104.5, 101.8,  97.3, 106.2, 111.4, 108.7],
  Canada:   [70.5,  70.2,  72.1,  74.4,  73.6,  72.5,  70.1,  75.3,  79.2,  77.8],
  BC:       [80.2,  83.1,  88.4,  94.1,  97.2,  93.4,  88.6,  96.7, 102.1,  99.3],
  Ontario:  [55.3,  54.1,  55.8,  57.2,  58.1,  56.9,  55.4,  59.2,  62.1,  61.4],
};

// Right-side padding so end labels don't clip
function csiChartPadding() {
  return window.innerWidth < 768 ? { right: 70 } : { right: 90 };
}

const csiCtx = document.getElementById('csiChart').getContext('2d');
new Chart(csiCtx, {
  type: 'line',
  data: {
    labels: csiYears,
    datasets: [
      {
        label: 'Alberta',
        data: csiData.Alberta,
        borderColor: ACCENT_BLUE,
        backgroundColor: 'transparent',
        borderWidth: 3,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: ACCENT_BLUE,
        tension: 0.3,
        annotateEnd: true,
      },
      {
        label: 'Canada',
        data: csiData.Canada,
        borderColor: '#ffffff',
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderDash: [],
        pointRadius: 2,
        pointHoverRadius: 4,
        pointBackgroundColor: '#ffffff',
        tension: 0.3,
        annotateEnd: true,
      },
      {
        label: 'BC',
        data: csiData.BC,
        borderColor: '#566577',
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderDash: [4, 3],
        pointRadius: 2,
        pointHoverRadius: 4,
        pointBackgroundColor: '#566577',
        tension: 0.3,
        annotateEnd: true,
      },
      {
        label: 'Ontario',
        data: csiData.Ontario,
        borderColor: '#3d5166',
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderDash: [4, 3],
        pointRadius: 2,
        pointHoverRadius: 4,
        pointBackgroundColor: '#3d5166',
        tension: 0.3,
        annotateEnd: true,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: csiChartPadding() },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#112233',
        borderColor: '#1e3a54',
        borderWidth: 1,
        titleFont: { family: "'IBM Plex Mono', monospace", size: 11 },
        bodyFont: { family: "'IBM Plex Sans', sans-serif", size: 11 },
        callbacks: {
          label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(1)}`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: GRID_COLOR, drawBorder: false },
        ticks: { color: TICK_COLOR, font: { family: "'IBM Plex Mono', monospace", size: 10 } },
        border: { color: GRID_COLOR },
      },
      y: {
        grid: { color: GRID_COLOR, drawBorder: false },
        ticks: {
          color: TICK_COLOR,
          font: { family: "'IBM Plex Mono', monospace", size: 10 },
          callback: v => v.toFixed(0),
        },
        border: { color: GRID_COLOR },
        title: {
          display: true,
          text: 'CSI (100 = 2006 baseline)',
          color: TICK_COLOR,
          font: { size: 10, family: "'IBM Plex Mono', monospace" },
        },
      },
    },
    interaction: { mode: 'index', intersect: false },
  },
});


// ── 2. Violent vs Property Crime Rate ─────────────────────────────────────
// Source: Statistics Canada Table 35-10-0177-01
// Statistic: Rate per 100,000 population, Alberta

const crimeYears = [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023];

const crimeRateData = {
  violent:  [1050, 1080, 1120, 1190, 1240, 1210, 1180, 1260, 1310, 1290],
  property: [4200, 4150, 4380, 4510, 4620, 4480, 4100, 4350, 4580, 4420],
};

const crimeCtx = document.getElementById('crimeRateChart').getContext('2d');
new Chart(crimeCtx, {
  type: 'line',
  data: {
    labels: crimeYears,
    datasets: [
      {
        label: 'Violent Crime',
        data: crimeRateData.violent,
        borderColor: '#C0392B',
        backgroundColor: 'rgba(192, 57, 43, 0.12)',
        borderWidth: 2,
        fill: true,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: '#C0392B',
        tension: 0.3,
      },
      {
        label: 'Property Crime',
        data: crimeRateData.property,
        borderColor: '#E67E22',
        backgroundColor: 'rgba(230, 126, 34, 0.10)',
        borderWidth: 2,
        fill: true,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: '#E67E22',
        tension: 0.3,
      },
    ],
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { right: 10 } },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          color: '#8a9bb0',
          font: { family: "'IBM Plex Mono', monospace", size: 10 },
          boxWidth: 12,
          boxHeight: 2,
          usePointStyle: false,
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: '#112233',
        borderColor: '#1e3a54',
        borderWidth: 1,
        titleFont: { family: "'IBM Plex Mono', monospace", size: 11 },
        bodyFont: { family: "'IBM Plex Sans', sans-serif", size: 11 },
        callbacks: {
          label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toLocaleString()} per 100k`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: TICK_COLOR,
          font: { family: "'IBM Plex Mono', monospace", size: 10 },
          maxRotation: 0,
        },
        border: { color: GRID_COLOR },
      },
      y: {
        grid: { color: GRID_COLOR, drawBorder: false },
        ticks: {
          color: TICK_COLOR,
          font: { family: "'IBM Plex Mono', monospace", size: 10 },
          callback: v => v.toLocaleString(),
        },
        border: { color: GRID_COLOR },
        title: {
          display: true,
          text: 'Rate per 100,000 population',
          color: TICK_COLOR,
          font: { size: 10, family: "'IBM Plex Mono', monospace" },
        },
      },
    },
    interaction: { mode: 'index', intersect: false },
  },
});


// ── 3. Court Lead Time by Region ───────────────────────────────────────────
// Source: Alberta Justice Public's Right to Know Report 2022/23
// Table 7: Alberta Court of Justice Criminal Lead Time (Weeks)

const regions = ['Edmonton Urban', 'Calgary Urban', 'Northern', 'Central', 'Southern'];

const leadTimeData = {
  '2020-21': [22, 18, 14, 11, 10],
  '2021-22': [25, 21, 16, 13, 11],
  '2022-23': [28, 24, 18, 14, 12],
};

// Calculate provincial average for 2022-23
const avg2223 = leadTimeData['2022-23'].reduce((a, b) => a + b, 0) / leadTimeData['2022-23'].length;

// Vertical reference-line plugin for the lead time chart
const avgLinePlugin = {
  id: 'avgLine',
  afterDraw(chart) {
    const ctx = chart.ctx;
    const xAxis = chart.scales.x;
    const yAxis = chart.scales.y;
    if (!xAxis || !yAxis) return;

    const xPos = xAxis.getPixelForValue(avg2223);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(xPos, yAxis.top);
    ctx.lineTo(xPos, yAxis.bottom);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = `10px 'IBM Plex Mono', monospace`;
    ctx.fillStyle = '#8a9bb0';
    ctx.textAlign = 'center';
    ctx.fillText('Prov. Avg', xPos, yAxis.top - 8);
    ctx.fillText(`${avg2223.toFixed(1)} wks`, xPos, yAxis.top + 6);
    ctx.restore();
  }
};

const courtCtx = document.getElementById('courtLeadChart').getContext('2d');
new Chart(courtCtx, {
  type: 'bar',
  plugins: [avgLinePlugin],
  data: {
    labels: regions,
    datasets: [
      {
        label: '2020-21',
        data: leadTimeData['2020-21'],
        backgroundColor: 'rgba(86, 101, 119, 0.55)',
        borderColor: 'rgba(86, 101, 119, 0.8)',
        borderWidth: 1,
        borderRadius: 0,
      },
      {
        label: '2021-22',
        data: leadTimeData['2021-22'],
        backgroundColor: 'rgba(86, 101, 119, 0.35)',
        borderColor: 'rgba(86, 101, 119, 0.6)',
        borderWidth: 1,
        borderRadius: 0,
      },
      {
        label: '2022-23',
        data: leadTimeData['2022-23'],
        backgroundColor: ACCENT_BLUE,
        borderColor: '#1a56c4',
        borderWidth: 1,
        borderRadius: 0,
      },
    ],
  },
  options: {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    layout: { padding: { top: 24, right: 10 } },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          color: '#8a9bb0',
          font: { family: "'IBM Plex Mono', monospace", size: 10 },
          boxWidth: 12,
          boxHeight: 10,
          padding: 14,
        },
      },
      tooltip: {
        backgroundColor: '#112233',
        borderColor: '#1e3a54',
        borderWidth: 1,
        titleFont: { family: "'IBM Plex Mono', monospace", size: 11 },
        bodyFont: { family: "'IBM Plex Sans', sans-serif", size: 11 },
        callbacks: {
          label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.x} weeks`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: GRID_COLOR, drawBorder: false },
        ticks: {
          color: TICK_COLOR,
          font: { family: "'IBM Plex Mono', monospace", size: 10 },
          callback: v => `${v}w`,
        },
        border: { color: GRID_COLOR },
        title: {
          display: true,
          text: 'Weeks from charge to disposition',
          color: TICK_COLOR,
          font: { size: 10, family: "'IBM Plex Mono', monospace" },
        },
      },
      y: {
        grid: { display: false },
        ticks: {
          color: '#e8edf2',
          font: { family: "'IBM Plex Sans', sans-serif", size: 11 },
        },
        border: { color: GRID_COLOR },
      },
    },
  },
});
