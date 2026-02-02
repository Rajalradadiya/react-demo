const valueOnTopPlugin = {
  id: "valueOnTop",
  afterDatasetsDraw(chart) {
    const { ctx } = chart;
    chart.data.datasets.forEach((dataset, i) => {
      const meta = chart.getDatasetMeta(i);
      meta.data.forEach((bar, index) => {
        const value = dataset.data[index];
        if (value === undefined) return;

        ctx.save();
        ctx.fillStyle = "#000";
        ctx.font = "600 13px Inter, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`${value}%`, bar.x, bar.y - 8);
        ctx.restore();
      });
    });
  },
};

export default valueOnTopPlugin;
