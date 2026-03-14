import { ResponsiveLine } from "@nivo/line";

const AttendanceChart = ({ data }) => {
  const chartData = [
    {
      id: "attendance",
      color: "hsl(4, 55%, 49%)",
      data: data.map((item) => ({
        x: item.date,
        y: item.attendance,
      })),
    },
  ];

  return (
    <ResponsiveLine
      data={chartData}
      margin={{ top: 20, right: 20, bottom: 40, left: 60 }}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        stacked: false,
        min: "auto",
        max: "auto",
      }}
      axisBottom={{
        legend: "Date",
        legendOffset: 36,
        legendPosition: "middle",
      }}
      axisLeft={{
        legend: "Attendance",
        legendOffset: -40,
        legendPosition: "middle",
      }}
      pointSize={8}
      pointBorderWidth={2}
      useMesh={true}
    />
  );
};

export default AttendanceChart;