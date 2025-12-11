function Svg(elem) {
  this.elem = elem;

  var size = elem.getBoundingClientRect();
  this.width = size.width;
  this.height = size.height;
}


Svg.prototype.clear = function() {
  // this.ctx.clearRect(0, 0, this.width, this.height);
};


Svg.prototype.path = function(points, color) {
  var d = [];

  d.push("M " + points[0].x.toFixed(3) + " " + points[0].y.toFixed(3));

  for (var i = 1; i < points.length; i++) {
    d.push("L " + points[i].x.toFixed(3) + " " + points[i].y.toFixed(3));
  }

  d.push("Z");

  var css_rgb = "rgb(" + color.r + " " + color.g + " " + color.b + " / " + color.a + ")";
  // console.log("c=", color.toHex());
  // console.log("a=", color.a);
  // console.log("x=", css_rgb);

  var xstyle = [];
  xstyle.push("fill: " + css_rgb);
  xstyle.push("stroke: " + css_rgb);
  xstyle.push("stroke-width: 0");

  var xpath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  xpath.setAttribute("d", d.join(" "));
  xpath.setAttribute("style", xstyle.join("; "));

  this.elem.append(xpath);
};


export { Svg };
