/* WORLDLY globe - orthographic projection of the same Natural Earth geometry
   used by the flat map. No libraries, no network, no images. */
(function () {
  "use strict";

  var D2R = Math.PI / 180;
  var R = 250;      // sphere radius in the 520x520 viewBox
  var CX = 260, CY = 260;

  function parseRings(d) {
    var rings = [];
    var parts = String(d).split("Z");
    for (var p = 0; p < parts.length; p++) {
      var chunk = parts[p].replace(/^\s*M/, "").replace(/[MLml]/g, " ");
      var nums = chunk.trim().split(/[\s,]+/);
      var ring = [];
      for (var i = 0; i + 1 < nums.length; i += 2) {
        var x = parseFloat(nums[i]), y = parseFloat(nums[i + 1]);
        if (!isFinite(x) || !isFinite(y)) continue;
        // 1000x500 equirectangular grid -> radians
        ring.push([(x / 1000) * 360 - 180, 90 - (y / 500) * 180]);
      }
      if (ring.length >= 3) rings.push(ring);
    }
    return rings;
  }

  function prep(countries) {
    return countries.map(function (g) {
      var rings = parseRings(g.d);
      var prepared = rings.map(function (ring) {
        var n = ring.length;
        var lon = new Float64Array(n), sinLat = new Float64Array(n), cosLat = new Float64Array(n);
        for (var i = 0; i < n; i++) {
          lon[i] = ring[i][0] * D2R;
          var lat = ring[i][1] * D2R;
          sinLat[i] = Math.sin(lat);
          cosLat[i] = Math.cos(lat);
        }
        return { n: n, lon: lon, sinLat: sinLat, cosLat: cosLat };
      });
      return { g: g, rings: prepared };
    });
  }

  function projectPoint(lon, sinLat, cosLat, rotLon, sinLat0, cosLat0) {
    var dLon = lon - rotLon;
    var cosDLon = Math.cos(dLon), sinDLon = Math.sin(dLon);
    var cosc = sinLat0 * sinLat + cosLat0 * cosLat * cosDLon;
    return {
      x: CX + R * cosLat * sinDLon,
      y: CY - R * (cosLat0 * sinLat - sinLat0 * cosLat * cosDLon),
      vis: cosc >= 0,
      cosc: cosc
    };
  }

  // interpolate the point on the segment where it crosses the limb
  function horizonPoint(a, b) {
    var lo = 0, hi = 1;
    for (var k = 0; k < 12; k++) {
      var mid = (lo + hi) / 2;
      var c = a.cosc + (b.cosc - a.cosc) * mid;
      if ((a.cosc >= 0) === (c >= 0)) lo = mid; else hi = mid;
    }
    var t = (lo + hi) / 2;
    return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, vis: true, cosc: 0 };
  }

  function limbArc(p1, p2) {
    // both points sit on the limb circle; walk the shorter way round
    var a1 = Math.atan2(p1.y - CY, p1.x - CX);
    var a2 = Math.atan2(p2.y - CY, p2.x - CX);
    var d = a2 - a1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    var steps = Math.max(2, Math.min(24, Math.round(Math.abs(d) / 0.12)));
    var out = [];
    for (var i = 1; i < steps; i++) {
      var a = a1 + (d * i) / steps;
      out.push([CX + R * Math.cos(a), CY + R * Math.sin(a)]);
    }
    return out;
  }

  function ringToPath(pts) {
    // pts: projected points for one ring. Returns path string or "".
    var n = pts.length;
    var anyVis = false, allVis = true;
    for (var i = 0; i < n; i++) {
      if (pts[i].vis) anyVis = true; else allVis = false;
    }
    if (!anyVis) return "";
    var f = function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); };
    if (allVis) {
      var d = "M" + pts[0].x.toFixed(1) + "," + pts[0].y.toFixed(1);
      for (var j = 1; j < n; j++) d += "L" + pts[j].x.toFixed(1) + "," + pts[j].y.toFixed(1);
      return d + "Z";
    }
    // start at a hidden->visible transition
    var start = -1;
    for (var s = 0; s < n; s++) {
      var prev = pts[(s - 1 + n) % n];
      if (pts[s].vis && !prev.vis) { start = s; break; }
    }
    if (start < 0) return "";
    var out = "";
    var cur = [];
    var i2 = start;
    var guard = 0;
    while (guard++ < n + 1) {
      var p = pts[i2];
      var nxt = pts[(i2 + 1) % n];
      if (p.vis) {
        cur.push([p.x, p.y]);
        if (!nxt.vis) {
          var hp = horizonPoint(p, nxt);
          cur.push([hp.x, hp.y]);
          // find the re-entry point
          var k = (i2 + 1) % n, scanned = 0;
          while (!pts[k].vis && scanned++ < n) k = (k + 1) % n;
          var entry = horizonPoint(pts[k], pts[(k - 1 + n) % n]);
          var arc = limbArc({ x: hp.x, y: hp.y }, { x: entry.x, y: entry.y });
          for (var m = 0; m < arc.length; m++) cur.push(arc[m]);
          cur.push([entry.x, entry.y]);
          out += "M" + cur.map(f).join("L") + "Z";
          cur = [];
          i2 = k;
          continue;
        }
      }
      i2 = (i2 + 1) % n;
    }
    if (cur.length > 2) out += "M" + cur.map(f).join("L") + "Z";
    return out;
  }

  function Globe(svg, opts) {
    var countries = prep(opts.geo);
    var rotLon = opts.lon || 20, rotLat = opts.lat || 15;
    var dragging = false, lastX = 0, lastY = 0, moved = false, pending = false;
    var NS = "http://www.w3.org/2000/svg";

    svg.setAttribute("viewBox", "0 0 520 520");
    svg.innerHTML =
      '<defs><radialGradient id="globe-ocean" cx="38%" cy="32%" r="78%">' +
      '<stop offset="0%" stop-color="#1a3358"/><stop offset="62%" stop-color="#12233d"/>' +
      '<stop offset="100%" stop-color="#0a1526"/></radialGradient>' +
      '<radialGradient id="globe-shine" cx="34%" cy="26%" r="55%">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity=".13"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>' +
      '<circle class="globe-ocean" cx="260" cy="260" r="250" fill="url(#globe-ocean)"/>' +
      '<g class="globe-grid"></g>' +
      '<g class="globe-countries"></g>' +
      '<circle class="globe-shine" cx="260" cy="260" r="250" fill="url(#globe-shine)" pointer-events="none"/>' +
      '<circle class="globe-limb" cx="260" cy="260" r="250" fill="none"/>';

    var gridG = svg.querySelector(".globe-grid");
    var cG = svg.querySelector(".globe-countries");

    function grid() {
      var parts = [];
      var step = 30;
      for (var lon = -180; lon < 180; lon += step) {
        var d = "";
        for (var lat = -90; lat <= 90; lat += 3) {
          var p = projectPoint(lon * D2R, Math.sin(lat * D2R), Math.cos(lat * D2R), rotLon * D2R, sinLat0, cosLat0);
          if (p.vis) d += (d ? "L" : "M") + p.x.toFixed(1) + "," + p.y.toFixed(1);
          else if (d) { parts.push(d); d = ""; }
        }
        if (d) parts.push(d);
      }
      for (var la = -60; la <= 60; la += 30) {
        var d2 = "";
        for (var lo = -180; lo <= 180; lo += 3) {
          var q = projectPoint(lo * D2R, Math.sin(la * D2R), Math.cos(la * D2R), rotLon * D2R, sinLat0, cosLat0);
          if (q.vis) d2 += (d2 ? "L" : "M") + q.x.toFixed(1) + "," + q.y.toFixed(1);
          else if (d2) { parts.push(d2); d2 = ""; }
        }
        if (d2) parts.push(d2);
      }
      gridG.innerHTML = parts.map(function (d) {
        return '<path d="' + d + '"/>';
      }).join("");
    }

    var sinLat0 = 0, cosLat0 = 1;

    function render() {
      pending = false;
      sinLat0 = Math.sin(rotLat * D2R);
      cosLat0 = Math.cos(rotLat * D2R);
      var sel = opts.selected ? opts.selected() : null;
      var cont = opts.continent ? opts.continent() : null;
      var out = [];
      for (var i = 0; i < countries.length; i++) {
        var c = countries[i], g = c.g;
        var color = (opts.colorFor && opts.colorFor(g)) || (opts.colors && opts.colors[g.c]) || "#2a3a55";
        var cls = "country" + (opts.hasProfile && opts.hasProfile(g) ? " has-profile" : "");
        if (cont && g.c !== cont) cls += " is-dim";
        if (sel === g.iso2) cls += " is-selected";
        var d = "";
        for (var r = 0; r < c.rings.length; r++) {
          var ring = c.rings[r];
          var pts = new Array(ring.n);
          var visible = 0;
          for (var k = 0; k < ring.n; k++) {
            var p = projectPoint(ring.lon[k], ring.sinLat[k], ring.cosLat[k], rotLon * D2R, sinLat0, cosLat0);
            pts[k] = p;
            if (p.vis) visible++;
          }
          if (!visible) continue;
          d += ringToPath(pts);
        }
        if (!d) continue;
        out.push('<path class="' + cls + '" data-iso="' + g.iso2 + '" d="' + d + '" style="--c:' + color + '"><title>' +
          (opts.label ? opts.label(g) : g.en) + "</title></path>");
      }
      cG.innerHTML = out.join("");
      grid();
      if (opts.onRender) opts.onRender(rotLon, rotLat);
    }

    function schedule() {
      if (pending) return;
      pending = true;
      window.requestAnimationFrame(render);
    }

    function setRot(lon, lat) {
      rotLon = ((lon + 180) % 360 + 360) % 360 - 180;
      rotLat = Math.max(-82, Math.min(82, lat));
      schedule();
    }

    svg.addEventListener("pointerdown", function (e) {
      dragging = true; moved = false;
      lastX = e.clientX; lastY = e.clientY;
      svg.setPointerCapture && svg.setPointerCapture(e.pointerId);
      svg.classList.add("is-dragging");
    });
    svg.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      lastX = e.clientX; lastY = e.clientY;
      var rect = svg.getBoundingClientRect();
      var scale = 520 / Math.max(1, rect.width);
      setRot(rotLon - dx * scale * 0.35, rotLat + dy * scale * 0.35);
    });
    function endDrag() {
      dragging = false;
      svg.classList.remove("is-dragging");
    }
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
    svg.addEventListener("pointerleave", function () { if (dragging) endDrag(); });

    svg.addEventListener("click", function (e) {
      var path = e.target.closest ? e.target.closest("path.country") : null;
      if (!path || moved) return;
      if (opts.onSelect) opts.onSelect(path.getAttribute("data-iso"));
    });

    svg.addEventListener("keydown", function (e) {
      var step = e.shiftKey ? 15 : 5;
      if (e.key === "ArrowLeft") { setRot(rotLon - step, rotLat); e.preventDefault(); }
      else if (e.key === "ArrowRight") { setRot(rotLon + step, rotLat); e.preventDefault(); }
      else if (e.key === "ArrowUp") { setRot(rotLon, rotLat + step); e.preventDefault(); }
      else if (e.key === "ArrowDown") { setRot(rotLon, rotLat - step); e.preventDefault(); }
    });

    render();

    return {
      refresh: schedule,
      setRotation: setRot,
      getRotation: function () { return { lon: rotLon, lat: rotLat }; },
      focusOn: function (lon, lat) { setRot(lon, lat); }
    };
  }

  window.WORLDLY_GLOBE = { create: Globe, parseRings: parseRings };
})();
