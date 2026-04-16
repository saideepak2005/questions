function getData() {
  const city = document.getElementById("city").value;
  const apiKey = "bd5e378503939ddaee76f12ad7a97608";
  const url =
    "https://api.openweathermap.org/data/2.5/forecast?q=" +
    city +
    "&appid=" +
    apiKey +
    "&units=metric";

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      let dates = [];
      let temps = [];

      data.list.forEach((item) => {
        dates.push(item.dt_txt);
        temps.push(item.main.temp);
      });

      // BAR CHART
      new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
          labels: dates,
          datasets: [
            {
              label: "Temp",
              data: temps,
            },
          ],
        },
      });

      // LINE CHART
      new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
          labels: dates,
          datasets: [
            {
              label: "Temp",
              data: temps,
            },
          ],
        },
      });

      // PIE CHART
      new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
          labels: dates,
          datasets: [
            {
              label: "Temp",
              data: temps,
            },
          ],
        },
      });
    });
}
