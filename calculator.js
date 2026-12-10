// Please reference our formula sheet to verify equations used

function Estimate() {

var runtime = document.getElementById("time").value;
if (runtime == "") {
alert("Put your time in the box please");
return;
}

var parts = runtime.split(":");
var mins = parseFloat(parts[0]);
var secs = 0;

if (parts.length > 1) {
  if (parts[1] != "" && parts[1] != " ") {
  secs = parseFloat(parts[1]);
  }
}

if (isNaN(mins) == true || isNaN(secs) == true) {
alert("Please Enter a Numerical Time");
return;
}
if (mins < 0 || secs < 0 || secs >= 60) {
alert("Please enter a valid time");
return;
}
if (mins == 0 && secs == 0) {
alert("Please enter a valid time");
return;
}

var temp1 = document.getElementById("temp1").value;
if (temp1 == "") {
alert("The First Temperature Box is Empty");
return;
}
temp1 = parseFloat(temp1);

var h1 = document.getElementById("h1").value;
if (h1 == "") {
alert("The First Humidity Box is Empty");
return;
}
h1 = parseFloat(h1);

if (h1 < 1) {
h1=1; }
if (h1>100) {
h1=100; }

var sky1 = document.getElementById("sky1").value;

var windtype1 = document.getElementById("windtype1").value;

var wind1 = document.getElementById("wind1").value;
if (wind1 == "" || wind1 < 0) {
wind1 = 0;
}
wind1 = parseFloat(wind1);

var pressure1 = document.getElementById("pressure1").value;
if (pressure1 == "") {
pressure1 = 29.92;
}
pressure1 = parseFloat(pressure1);
if (isNaN(pressure1) == true) {
pressure1 = 29.92;
}
if (pressure1 < 28.5) {
pressure1 = 29.92;
}
if (pressure1 > 31) {
pressure1 = 29.92;
}

var elev1 = document.getElementById("elev1").value;
if (elev1 == "") {
elev1 = 0;
}
elev1 = parseFloat(elev1);

var maxup1 = document.getElementById("maxup1").value;
if (maxup1 == "") {
maxup1 = 0;
}
maxup1 = parseFloat(maxup1);

var decline1 = document.getElementById("decline1").value;
if (decline1 == "") {
decline1 = 0;
}
decline1 = parseFloat(decline1)

var incline1 = document.getElementById("incline1").value;
if (incline1 == "") {
  incline1 = 0;
}
incline1 = parseFloat(incline1);

var maxdown1 = document.getElementById("maxdown1").value;
if (maxdown1 == "") {
maxdown1 = 0;
}
maxdown1 = parseFloat(maxdown1);

var laps1 = document.getElementById("laps1").value;
if (laps1 == "") {
laps1 = 1;
}
laps1 = parseFloat(laps1);
if (isNaN(laps1) == true) {
  laps1 = 1;
}
if (laps1 <= 0) {
laps1 = 1;
}

var surface1 = document.getElementById("surface1").value;

var totaltime = mins * 60 + secs;
var celcius1 = (temp1 - 32)* (5/9)
var g1 = Math.log(h1/100) + (17.62*celcius1) / (243.12 + celcius1)
var dew1 = (243.12*g1)/(17.62-g1)*(9/5) + 32

var sun_effectiveness1 = (temp1 - 50) / 20
if (sun_effectiveness1 < 0) {
sun_effectiveness1 = 0;
}
if (sun_effectiveness1 > 1) {
sun_effectiveness1 = 1;
}

var sun1 = 0;
if (sky1 == "clear") {
  sun1 = 8;
}
if (sky1 == "partly cloudy") {
  sun1 = 4;
}

var heat_sum1 = dew1 + temp1 + (sun1 * sun_effectiveness1);

//This is the Hadley Table, look at the formula sheet doc to see it

var hadley1 = 0;
if (heat_sum1 <= 100) {
  hadley1 = 0;
} else if (heat_sum1 <= 110) {
  hadley1 = 0 + (0.5 - 0) * (heat_sum1 - 100) / (110 - 100);
} else if (heat_sum1 <= 120) {
  hadley1 = 0.5 + (1.0 - 0.5) * (heat_sum1 - 110) / (120 - 110);
} else if (heat_sum1 <= 130) {
  hadley1 = 1.0 + (2.0 - 1.0) * (heat_sum1 - 120) / (130 - 120);
} else if (heat_sum1 <= 140) {
  hadley1 = 2.0 + (3.0 - 2.0) * (heat_sum1 - 130) / (140 - 130);
} else if (heat_sum1 <= 150) {
  hadley1 = 3.0 + (4.5 - 3.0) * (heat_sum1 - 140) / (150 - 140);
} else if (heat_sum1 <= 160) {
  hadley1 = 4.5 + (6.0 - 4.5) * (heat_sum1 - 150) / (160 - 150);
} else if (heat_sum1 <= 170) {
  hadley1 = 6.0 + (8.0 - 6.0) * (heat_sum1 - 160) / (170 - 160);
} else if (heat_sum1 <= 180) {
  hadley1 = 8.0 + (10.0 - 8.0) * (heat_sum1 - 170) / (180 - 170);
} else if (heat_sum1 <= 200) {
  hadley1 = 10.0 + (16.0 - 10.0) * (heat_sum1 - 180) / (200 - 180);
} else if (heat_sum1 >= 200) {
  hadley1 = 16;
}

var cold_slowdown1 = 0;
if (temp1 < 20) {
  cold_slowdown1= (1.2 + .12 * (20-temp1));
} else if (temp1 < 40) {
  cold_slowdown1 = 0.06 * (40-temp1);
}

var total_thermal1 = (0.6 * hadley1) + (0.6 * cold_slowdown1)

// This is not on the formual sheet cuz I found a more accurate one to use
var velocity = (3.10686) / (totaltime / 3600);
var speedratio1 = wind1 / velocity;
var totalwind1 = 0;
if (windtype1 == "loop") {
  totalwind1 = 0.012 *  velocity* velocity * (speedratio1 * speedratio1 + 0.3 * speedratio1);
} else if (windtype1 == "headwind") {
  totalwind1 = 0.012 * velocity * velocity * (speedratio1 * speedratio1 + 2 * speedratio1);
} else if (windtype1 == "tailwind") {
  var speedratio1_copy = speedratio1;
  if (speedratio1_copy > 1) {
    speedratio1_copy = 1;
  }
 totalwind1 = 0.012 * velocity * velocity * (speedratio1_copy * speedratio1_copy - 2 * speedratio1_copy);
}

var pressureAltitude1 = elev1 + 1000 * (29.92 - pressure1);
if (pressureAltitude1 < 0) {
  pressureAltitude1 = 0; }
var a1 = 0;
if (pressureAltitude1 <= 1000) {
  a1 = 0.1 * pressureAltitude1 / 1000;
} else if (pressureAltitude1 <= 3000) {
  a1 = 0.1 + 0.35 * (pressureAltitude1 - 1000) / 1000;
} else if (pressureAltitude1 >= 3000) {
  var extra_elevation1 = (pressureAltitude1 - 3000) / 1000;
  a1 = 0.8 + 1.5 * extra_elevation1 + 0.12 * Math.pow(extra_elevation1, 1.8);
}

if (maxup1 <= 0)
{ maxup1 = 4; } // Doing this so it sets UM equal to 1
var up1 = incline1 * laps1;
var down1 = decline1 * laps1;
var um1 = 1 + 0.03 * (maxup1 - 4);
if (um1 < 0.9) { um1 = 0.9; }
if (um1 > 1.8) { um1 = 1.8; }
var dm1 = 1;
if (maxdown1 > 8) {
  dm1 = 1 - 0.07 * (maxdown1 - 8);
  if (dm1 < 0.25) { dm1 = 0.25; }
}
var cost1 = 0.014 * up1 * (1 + up1 / 2400) * um1;
if (cost1 > 30) { cost1 = 30; }
var back1 = 0.009 * down1 * dm1;
if (back1 > 5.5) { back1 = 5.5; }
var l1 = cost1 - back1;
if (l1 < -5.5) { l1 = -5.5; }

var r1 = 0;
if (sky1 == "light rain") { r1 = 0.3; }
if (sky1 == "steady rain") { r1 = 0.8; }
if (sky1 == "snowing") { r1 = 0.8; }
if (sky1 == "heavy rain") { r1 = 1.6; }

var surface_slowdown1 = 0;
if (surface1 == "packed dirt") { surface_slowdown1 = 1; }
if (surface1 == "short grass") { surface_slowdown1 = 2; }
if (surface1 == "long grass") { surface_slowdown1 = 3.5; }
if (surface1 == "wet grass") { surface_slowdown1 = 4.5; }
if (surface1 == "snow") { surface_slowdown1 = 7; }
if (surface1 == "mud") { surface_slowdown1 = 8; }
if (surface1 == "sand") { surface_slowdown1 = 15; }


var coursediff1 = (1+ total_thermal1 / 100) * (1+ totalwind1 / 100) * (1 + a1/100) * (1+ l1 / 100) * (1 + r1 / 100) * (1 + surface_slowdown1 / 100)

var temp2 = document.getElementById("temp2").value;
if (temp2 == "") {
  alert("The Second Temperature Box is Empty");
  return;
}
temp2 = parseFloat(temp2);

var h2 = document.getElementById("h2").value;
if (h2 == "") {
  alert("The Second Humidity Box is Empty");
  return;
}
h2 = parseFloat(h2);

if (h2 < 1) {
  h2 = 1;
}
if (h2 > 100) {
  h2 = 100;
}

var sky2 = document.getElementById("sky2").value;
var windtype2 = document.getElementById("windtype2").value;

var wind2 = document.getElementById("wind2").value;
if (wind2 == "" || wind2 < 0) {
  wind2 = 0;
}
wind2 = parseFloat(wind2);

var pressure2 = document.getElementById("pressure2").value;
if (pressure2 == "") {
  pressure2 = 29.92; // 29.92 is standerd atmospheric pressure
}
pressure2 = parseFloat(pressure2);
if (isNaN(pressure2) == true) {
  pressure2 = 29.92;
}
if (pressure2 < 28.5) {
  pressure2 = 29.92;
}
if (pressure2 > 31) {
  pressure2 = 29.92;
}

var elev2 = document.getElementById("elev2").value;
if (elev2 == "") {
  elev2 = 0;
}
elev2 = parseFloat(elev2);

var maxup2 = document.getElementById("maxup2").value;
if (maxup2 == "") {
  maxup2 = 0;
}
maxup2 = parseFloat(maxup2);

var decline2 = document.getElementById("decline2").value;
if (decline2 == "") {
  decline2 = 0;
}
decline2 = parseFloat(decline2);

var incline2 = document.getElementById("incline2").value;
if (incline2 == "") {
  incline2 = 0;
}
incline2 = parseFloat(incline2);

var maxdown2 = document.getElementById("maxdown2").value;
if (maxdown2 == "") {
  maxdown2 = 0;
}
maxdown2 = parseFloat(maxdown2);

var laps2 = document.getElementById("laps2").value;
if (laps2 == "") {
  laps2 = 1;
}
laps2 = parseFloat(laps2);
if (isNaN(laps2) == true) {
  laps2 = 1;
}
if (laps2 <= 0) {
  laps2 = 1;
}

var surface2 = document.getElementById("surface2").value;

var celcius2 = (temp2 - 32) * (5 / 9);
var g2 = Math.log(h2 / 100) + (17.62 * celcius2) / (243.12 + celcius2);
var dew2 = (243.12 * g2) / (17.62 - g2) * (9 / 5) + 32;

var sun_effectiveness2 = (temp2 - 50) / 20;
if (sun_effectiveness2 < 0) {
  sun_effectiveness2 = 0;
}
if (sun_effectiveness2 > 1) {
  sun_effectiveness2 = 1;
}

var sun2 = 0;
if (sky2 == "clear") {
  sun2 = 8;
}
if (sky2 == "partly cloudy") {
  sun2 = 4;
}

var heat_sum2 = dew2 + temp2 + (sun2 * sun_effectiveness2);

// This is the Hadley Table, look at the formula sheet doc to see it
var hadley2 = 0;
if (heat_sum2 <= 100) {
  hadley2 = 0;
} else if (heat_sum2 <= 110) {
  hadley2 = 0 + (0.5 - 0) * (heat_sum2 - 100) / (110 - 100);
} else if (heat_sum2 <= 120) {
  hadley2 = 0.5 + (1.0 - 0.5) * (heat_sum2 - 110) / (120 - 110);
} else if (heat_sum2 <= 130) {
  hadley2 = 1.0 + (2.0 - 1.0) * (heat_sum2 - 120) / (130 - 120);
} else if (heat_sum2 <= 140) {
  hadley2 = 2.0 + (3.0 - 2.0) * (heat_sum2 - 130) / (140 - 130);
} else if (heat_sum2 <= 150) {
  hadley2 = 3.0 + (4.5 - 3.0) * (heat_sum2 - 140) / (150 - 140);
} else if (heat_sum2 <= 160) {
  hadley2 = 4.5 + (6.0 - 4.5) * (heat_sum2 - 150) / (160 - 150);
} else if (heat_sum2 <= 170) {
  hadley2 = 6.0 + (8.0 - 6.0) * (heat_sum2 - 160) / (170 - 160);
} else if (heat_sum2 <= 180) {
  hadley2 = 8.0 + (10.0 - 8.0) * (heat_sum2 - 170) / (180 - 170);
} else if (heat_sum2 <= 200) {
  hadley2 = 10.0 + (16.0 - 10.0) * (heat_sum2 - 180) / (200 - 180);
} else if (heat_sum2 >= 200) {
  hadley2 = 16;
}

var cold_slowdown2 = 0;
if (temp2 < 20) {
  cold_slowdown2 = (1.2 + 0.12 * (20 - temp2));
} else if (temp2 < 40) {
  cold_slowdown2 = 0.06 * (40 - temp2);
}

var total_thermal2 = (0.6 * hadley2) + (0.6 * cold_slowdown2);

// This is not on the formula sheet cuz I found a more accurate one to use
var speedratio2 = wind2 / velocity;
var totalwind2 = 0;
if (windtype2 == "loop") {
  totalwind2 = 0.012 * velocity * velocity * (speedratio2 * speedratio2 + 0.3 * speedratio2);
} else if (windtype2 == "headwind") {
  totalwind2 = 0.012 * velocity * velocity * (speedratio2 * speedratio2 + 2 * speedratio2);
} else if (windtype2 == "tailwind") {
  var speedratio2_copy = speedratio2;
  if (speedratio2_copy > 1) {
    speedratio2_copy = 1;
  }
  totalwind2 = 0.012 * velocity * velocity * (speedratio2_copy * speedratio2_copy - 2 * speedratio2_copy);
}

var pressureAltitude2 = elev2 + 1000 * (29.92 - pressure2);
if (pressureAltitude2 < 0) {
  pressureAltitude2 = 0;
}
var a2 = 0;
if (pressureAltitude2 <= 1000) {
  a2 = 0.1 * pressureAltitude2 / 1000;
} else if (pressureAltitude2 <= 3000) {
  a2 = 0.1 + 0.35 * (pressureAltitude2 - 1000) / 1000;
} else if (pressureAltitude2 >= 3000) {
  var extra_elevation2 = (pressureAltitude2 - 3000) / 1000;
  a2 = 0.8 + 1.5 * extra_elevation2 + 0.12 * Math.pow(extra_elevation2, 1.8);
}

if (maxup2 <= 0) {
  maxup2 = 4; // Doing this so it sets UM equal to 1
}
var up2 = incline2 * laps2;
var down2 = decline2 * laps2;
var um2 = 1 + 0.03 * (maxup2 - 4);
if (um2 < 0.9) { um2x = 0.9; }
if (um2 > 1.8) { um2 = 1.8; }
var dm2 = 1;
if (maxdown2 > 8) {
  dm2 = 1 - 0.07 * (maxdown2 - 8);
  if (dm2 < 0.25) { dm2 = 0.25; }
}
var cost2 = 0.014 * up2 * (1 + up2 / 2400) * um2;
if (cost2 > 30) { cost2 = 30; }
var back2 = 0.009 * down2 * dm2;
if (back2 > 5.5) { back2 = 5.5; }
var l2 = cost2 - back2;
if (l2 < -5.5) { l2 = -5.5; }

var r2 = 0;
if (sky2 == "light rain") { r2 = 0.3; }
if (sky2 == "steady rain") { r2 = 0.8; }
if (sky2 == "snowing") { r2 = 0.8; }
if (sky2 == "heavy rain") { r2 = 1.6; }

var surface_slowdown2 = 0;
if (surface2 == "packed dirt") { surface_slowdown2 = 1; }
if (surface2 == "short grass") { surface_slowdown2 = 2; }
if (surface2 == "long grass") { surface_slowdown2 = 3.5; }
if (surface2 == "wet grass") { surface_slowdown2 = 4.5; }
if (surface2 == "snow") { surface_slowdown2 = 7; }
if (surface2 == "mud") { surface_slowdown2 = 8; }
if (surface2 == "sand") { surface_slowdown2 = 15; }

var coursediff2 = (1 + total_thermal2 / 100) * (1 + totalwind2 / 100) * (1 + a2 / 100) * (1 + l2 / 100) * (1 + r2 / 100) * (1 + surface_slowdown2 / 100);

var ratio = coursediff2 / coursediff1
if (isNaN(ratio)==true) {
  alert("Something is not right in the boxes")
  return;
}

var estimate = totaltime * ratio;
var u = 0.007 + 0.1* (Math.abs(ratio-1));
var low = estimate * (1-u);
var high = estimate * (1+u);

var s1 = Math.round(estimate);
var m1 = Math.floor(s1/60);
var sec1 = s1 % 60;
if (sec1 < 10) {
  sec1 = "0" + sec1;
}

var s2 = Math.round(low);
var m2 = Math.floor(s2 / 60);
var sec2 = s2 % 60;
if (sec2 < 10) {
  sec2 = "0" + sec2;
}

var s3 = Math.round(high);
var m3 = Math.floor(s3 / 60);
var sec3 = s3 % 60;
if (sec3 < 10) { sec3 = "0" + sec3; }

document.getElementById("answer").innerHTML = "<h3><strong>*Estimate: " + m1 + ":" + sec1 + "</strong></h3><h3><strong>Range: " + m2 + ":" + sec2 + " to " + m3 + ":" + sec3 + "</strong></h3><br>*Assuming that you ran that race in good health";
}
