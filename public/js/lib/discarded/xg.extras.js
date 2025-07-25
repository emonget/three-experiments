/* eslint-disable */
console.log("XG.extras");

export const Detector = {
    canvas: !!window.CanvasRenderingContext2D,
    webgl: function() {
        try {
            var e = document.createElement("canvas");
            return !(!window.WebGLRenderingContext || !e.getContext("webgl") && !e.getContext("experimental-webgl"))
        } catch (t) {
            return !1
        }
    }(),
    workers: !!window.Worker,
    fileapi: window.File && window.FileReader && window.FileList && window.Blob,
    supportsTransferables: function() {
        var e = !1;
        try {
            var t = new ArrayBuffer(1)
              , r = window.URL || window.webkitURL
              , a = new Blob([""],{
                type: "application/x-javascript"
            })
              , i = r.createObjectURL(a)
              , o = new Worker(i);
            o.postMessage(t, [t]),
            e = 0 === t.byteLength
        } catch (n) {
            console.error(n)
        }
        return e
    },
    deferredCapable: function() {
        function e(e, t, r) {
            var a = e.createFramebuffer()
              , i = e.createTexture();
            e.bindTexture(e.TEXTURE_2D, i),
            e.texImage2D(e.TEXTURE_2D, 0, t, 2, 2, 0, t, r, null),
            e.bindFramebuffer(e.FRAMEBUFFER, a),
            e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, i, 0);
            var o = e.checkFramebufferStatus(e.FRAMEBUFFER);
            return e.bindFramebuffer(e.FRAMEBUFFER, null),
            e.bindTexture(e.TEXTURE_2D, null),
            o === e.FRAMEBUFFER_COMPLETE
        }
        try {
            var t = document.createElement("canvas")
              , r = t.getContext("webgl") || t.getContext("experimental-webgl")
              , a = r.getExtension("OES_texture_float")
              , i = r.getExtension("WEBGL_draw_buffers")
              , o = a && e(r, r.RGBA, r.FLOAT);
            return o || !!i
        } catch (n) {
            return !1
        }
    }(),
    getWebGLErrorMessage: function(e) {
        var t = window.innerHeight
          , r = (window.screen.availHeight,
        50)
          , a = 4
          , i = 0;
        451 > t && (a = 1,
        r = 75);
        var o = document.createElement("div");
        o.style.border = "solid 0px #f00",
        o.style.color = "#eee",
        o.style.width = "100%",
        o.style.height = t - i + "px",
        o.style.position = "absolute",
        o.style.top = "0px",
        o.style.left = "0px",
        o.style.margin = "0",
        o.style.padding = "0",
        o.style.paddingBottom = i + "px",
        o.style.display = "block",
        o.style.backgroundSize = "auto 100%",
        e && (o.style.background = "url('" + e + "') no-repeat center");
        var n = document.createElement("div");
        n.style.fontFamily = "Avenir, Helvetica, Arial, sans-serif",
        n.style.fontWeight = "bold",
        n.style.textAlign = "center",
        n.style.lineHeight = "1.5em",
        n.style.background = "#000",
        n.style.opacity = "0.75",
        n.style.padding = "1em",
        n.style.margin = "0 auto 0",
        n.style.marginTop = a + "em",
        n.style.width = r + "%",
        n.style.border = "solid 0px #fff";
        var s = ""
          , l = ["<b>THIS DEMO REQUIRES WEBGL</b><br/><br/>", 'Your graphics card does not seem to support <a href="http://khronos.org/webgl/wiki/Getting_a_WebGL_Implementation" target="_top">WebGL</a>.<br/>', 'Find out how to get WebGL working <a href="http://get.webgl.org/" target="_top">here</a> or try visiting with a different browser or computer.'].join("\n")
          , h = ["<b>THIS DEMO REQUIRES WEBGL</b><br/><br/>", 'Your browser does not seem to support <a href="http://khronos.org/webgl/wiki/Getting_a_WebGL_Implementation" target="_top">WebGL</a>.<br/>', 'Find out how to get browser with WebGL support <a href="http://get.webgl.org/" target="_top">here</a>.'].join("\n")
          , d = ["<b>THIS DEMO REQUIRES ADVANCED WEBGL FEATURES</b><br/><br/>", 'Your graphics card or browser does not seem to support rendering into <a href="https://www.khronos.org/registry/webgl/extensions/WEBGL_draw_buffers/" target="_top">Multiple-Render-Targets</a>', ' or <a href="https://www.khronos.org/registry/webgl/extensions/OES_texture_float/" target="_top">Floating Point Render-Targets</a>.<br/><br/>', "Try visiting on a different browser or different computer (try desktop PC or notebook, only very few phones or tablets support required features)."].join("\n");
        return this.webgl ? this.deferredCapable || (s = d) : s = window.WebGLRenderingContext ? l : h,
        n.innerHTML = s,
        o.appendChild(n),
        o
    },
    addGetWebGLMessage: function(e) {
        e = e || {};
        var t = void 0 !== e.parent ? e.parent : document.body
          , r = void 0 !== e.id ? e.id : "oldie"
          , a = void 0 !== e.fallbackImg ? e.fallbackImg : null
          , i = Detector.getWebGLErrorMessage(a);
        i.id = r;
        var o = 0
          , n = function() {
            var e = (document.body,
            document.documentElement,
            window.innerHeight);
            i.style.height = e - o + "px"
        };
        window.addEventListener("resize", n, !1),
        t.appendChild(i)
    }
}

GPUDetector = function() {
    var e = void 0
      , t = {}
      , r = [["Nvidia", "GeForce", "GTX Titan X SLI", 28274, !0, !0], ["Nvidia", "GeForce", "GTX 980 Ti SLI", 26966, !0, !0], ["AMD", "Radeon", "R9 295X2", 22073, !0, !0], ["Nvidia", "GeForce", "GTX 980M SLI", 18632, !1, !0], ["Nvidia", "GeForce", "GTX Titan Z", 17851, !0, !0], ["Nvidia", "GeForce", "GTX Titan X", 17470, !0, !1], ["Nvidia", "Quadro", "M6000", 16993, !0, !1], ["Nvidia", "GeForce", "GTX 980 Ti", 16978, !0, !1], ["AMD", "Radeon", "R9 Fury X", 16096, !0, !1], ["Nvidia", "GeForce", "GTX 970M SLI", 14873, !1, !0], ["AMD", "Radeon", "R9 Fury", 14580, !0, !1], ["AMD", "Radeon", "R9 Nano", 13888, !0, !1], ["Nvidia", "GeForce", "GTX 980", 13386, !0, !1], ["Nvidia", "GeForce", "GTX 980 notebook", 13340, !1, !1], ["AMD", "Radeon", "R9 390X", 12855, !0, !1], ["AMD", "Radeon", "R9 390", 12044, !0, !1], ["AMD", "Radeon", "R9 290X", 11862, !0, !1], ["Nvidia", "GeForce", "GTX 880M SLI", 11817, !1, !0], ["Nvidia", "GeForce", "GTX 690", 11713, !0, !0], ["Nvidia", "GeForce", "GTX Titan Black", 11494, !0, !1], ["Nvidia", "GeForce", "GTX 780 Ti", 11275, !0, !1], ["Nvidia", "GeForce", "GTX 780M SLI", 10091, !1, !0], ["Nvidia", "GeForce", "GTX 970", 10282, !0, !1], ["AMD", "Radeon", "R9 290", 10019, !0, !1], ["Nvidia", "GeForce", "GTX Titan", 9913, !0, !1], ["Nvidia", "GeForce", "GTX 980M", 9741, !1, !1], ["Nvidia", "Quadro", "K6000", 9717, !0, !1], ["Nvidia", "GeForce", "GTX 780", 9471, !0, !1], ["AMD", "Radeon", "R9 380X", 9250, !0, !1], ["Nvidia", "Quadro", "M5000M", 9103, !1, !1], ["AMD", "Radeon", "R9 280X", 8402, !0, !1], ["AMD", "Radeon", "R9 380", 8334, !0, !1], ["AMD", "FirePro", "W8100", 8159, !0, !1], ["AMD", "Radeon", "R9 285", 7951, !0, !1], ["AMD", "Radeon", "HD 7970", 7852, !0, !1], ["Nvidia", "GeForce", "GTX 770", 7707, !0, !1], ["Nvidia", "GeForce", "GTX 970M", 7615, !1, !1], ["Nvidia", "GeForce", "GTX 960", 7542, !0, !1], ["AMD", "Radeon", "R9 280", 7223, !0, !1], ["Nvidia", "GeForce", "GTX 680", 7001, !0, !1], ["AMD", "Radeon", "R9 M395X", 6859, !1, !1], ["AMD", "Radeon", "R9 M395", 6819, !1, !1], ["Nvidia", "GeForce", "GTX 950", 6764, !0, !1], ["AMD", "Radeon", "R9 M295X", 6590, !1, !1], ["AMD", "Radeon", "HD 7950", 6410, !0, !1], ["Nvidia", "GeForce", "GTX 670", 6286, !0, !1], ["Nvidia", "GeForce", "GTX 880M", 6101, !1, !1], ["Nvidia", "GeForce", "GTX 860M SLI", 5941, !1, !0], ["AMD", "Radeon", "R9 270X", 5954, !0, !1], ["Nvidia", "GeForce", "GTX 760", 5906, !0, !1], ["Nvidia", "GeForce", "GTX 660 Ti", 5720, !0, !1], ["AMD", "Radeon", "R9 270", 5716, !0, !1], ["Nvidia", "GeForce", "GTX 965M", 5394, !1, !1], ["AMD", "Radeon", "HD 7870", 5295, !0, !1], ["AMD", "Radeon", "R9 M290X", 5294, !1, !1], ["Nvidia", "GeForce", "GTX 780M", 5244, !1, !1], ["Nvidia", "GeForce", "GTX 580", 5045, !0, !0], ["AMD", "Radeon", "R9 370", 5041, !0, !1], ["AMD", "Radeon", "HD 8970M", 5038, !1, !1], ["Nvidia", "Quadro", "K5000", 5007, !0, !1], ["AMD", "Radeon", "R7 265", 4948, !0, !1], ["Nvidia", "Quadro", "K5100M", 4776, !1, !1], ["Nvidia", "GeForce", "GTX 680MX", 4758, !1, !1], ["Nvidia", "GeForce", "GTX 870M", 4694, !1, !1], ["AMD", "Radeon", "HD 7970M", 4694, !1, !1], ["Nvidia", "GeForce", "GTX 660", 4524, !0, !1], ["Nvidia", "GeForce", "GTX 960M", 4365, !1, !1], ["Nvidia", "GeForce", "GTX 570", 4336, !0, !1], ["AMD", "Radeon", "HD 7850", 4224, !0, !1], ["Nvidia", "GeForce", "GTX 750 Ti", 4211, !0, !1], ["Nvidia", "GeForce", "GT 755M SLI", 4106, !1, !0], ["Nvidia", "GeForce", "GTX 680M", 4049, !1, !1], ["AMD", "Radeon", "R9 260X", 4016, !0, !1], ["AMD", "Radeon", "HD 6970", 3995, !0, !1], ["Nvidia", "GeForce", "GTX 860M", 3919, !1, !1], ["AMD", "Radeon", "R7 260", 3885, !0, !1], ["AMD", "Radeon", "R9 360", 3839, !0, !1], ["AMD", "FirePro", "M6100", 3837, !1, !1], ["Nvidia", "GeForce", "GTX 750", 3810, !0, !1], ["AMD", "Radeon", "HD 7790", 3759, !0, !1], ["Nvidia", "GeForce", "GT 750M SLI", 3703, !1, !0], ["Nvidia", "Quadro", "K4100M", 3654, !1, !1], ["AMD", "Radeon", "HD 5870", 3613, !0, !1], ["Nvidia", "GeForce", "GTX 950M", 3568, !1, !1], ["AMD", "Radeon", "HD 6950", 3553, !0, !1], ["Nvidia", "GeForce", "GTX 480", 3480, !0, !1], ["AMD", "Radeon", "R9 M385X", 3352, !1, !1], ["AMD", "Radeon", "R9 M280X", 3349, !1, !1], ["Nvidia", "GeForce", "GTX 770M", 3347, !1, !1], ["Nvidia", "GeForce", "GTX 560 Ti", 3256, !0, !1], ["Nvidia", "GeForce", "GTX 650 Ti", 3329, !0, !1], ["Nvidia", "Quadro", "K4000", 3229, !0, !1], ["AMD", "Radeon", "HD 6870", 3204, !0, !1], ["Nvidia", "GeForce", "GTX 850M", 3118, !1, !1], ["AMD", "Radeon", "HD 5850", 3037, !0, !1], ["AMD", "Radeon", "HD 7770", 3016, !0, !1], ["Nvidia", "GeForce", "GTX 560", 2886, !0, !1], ["Nvidia", "GeForce", "945M", 2884, !1, !1], ["Nvidia", "GeForce", "GTX 675MX", 2831, !0, !1], ["Nvidia", "GeForce", "GTX 470", 2802, !0, !1], ["Nvidia", "Quadro", "K5000M", 2797, !1, !1], ["AMD", "Radeon", "HD 5830", 2778, !0, !1], ["Nvidia", "GeForce", "GTX 460", 2762, !0, !1], ["AMD", "Radeon", "HD 6850", 2707, !0, !1], ["Nvidia", "Quadro", "6000", 2563, !0, !1], ["AMD", "Radeon", "HD 6990M", 2560, !1, !1], ["Nvidia", "GeForce", "GTX 580M", 2509, !1, !1], ["Nvidia", "GeForce", "GTX 765M", 2479, !1, !1], ["AMD", "Radeon", "HD 7870M", 2478, !1, !1], ["AMD", "Radeon", "R9 M370X", 2419, !1, !1], ["Nvidia", "Quadro", "K620", 2381, !0, !1], ["Nvidia", "Quadro", "K3100M", 2381, !1, !1], ["Nvidia", "GeForce", "845M", 2362, !1, !1], ["Nvidia", "GeForce", "GTX 675M", 2331, !1, !1], ["Nvidia", "GeForce", "GTX 485M", 2330, !1, !1], ["AMD", "FirePro", "M6000", 2398, !1, !1], ["AMD", "FirePro", "M5100", 2327, !1, !1], ["Nvidia", "GeForce", "GTX 760M", 2271, !1, !1], ["Nvidia", "GeForce", "GTX 465", 2253, !0, !1], ["AMD", "Radeon", "HD 7750", 2215, !0, !1], ["Nvidia", "Quadro", "K4000M", 2199, !1, !1], ["AMD", "Radeon", "HD 6970M", 2186, !1, !1], ["AMD", "Radeon", "HD 8870M", 2168, !1, !1], ["AMD", "Radeon", "R7 250", 2147, !0, !1], ["Nvidia", "GeForce", "GT 755M", 2105, !1, !1], ["AMD", "Radeon", "HD 5770", 2072, !0, !1], ["Nvidia", "GeForce", "Surface Book", 2031, !1, !1], ["Nvidia", "GeForce", "GTX 570M", 2020, !1, !0], ["Nvidia", "GeForce", "GTX 650", 2002, !0, !1], ["AMD", "Radeon", "R9 M265X", 1997, !1, !1], ["AMD", "Radeon", "HD 6770", 1951, !0, !1], ["Nvidia", "GeForce", "GTX 670M", 1950, !1, !1], ["AMD", "Radeon", "R7 M275DX", 1931, !1, !0], ["AMD", "Radeon", "R9 M275", 1885, !1, !1], ["Nvidia", "GeForce", "GTX 550 Ti", 1881, !0, !1], ["Nvidia", "Quadro", "5000", 1873, !0, !1], ["AMD", "Radeon", "HD 8850M", 1845, !1, !1], ["Intel", "Iris Pro", "6200", 1773, !1, !1], ["Nvidia", "GeForce", "GTX 660M", 1751, !1, !1], ["Nvidia", "GeForce", "GT 640", 1735, !0, !1], ["Nvidia", "GeForce", "GTS 450", 1724, !0, !1], ["AMD", "Radeon", "R8 M365DX", 1716, !1, !0], ["AMD", "FirePro", "M4000", 1713, !1, !1], ["AMD", "Radeon", "HD 7730", 1689, !0, !1], ["AMD", "Radeon", "R9 M375", 1679, !1, !1], ["Nvidia", "GeForce", "GTX 470M", 1664, !1, !1], ["Nvidia", "Quadro", "K620M", 1621, !1, !1], ["Nvidia", "Quadro", "K2100M", 1609, !1, !1], ["AMD", "Radeon", "HD 6750", 1594, !0, !1], ["Nvidia", "GeForce", "940M", 1582, !1, !1], ["Nvidia", "GeForce", "GT 750M", 1574, !1, !1], ["Nvidia", "GeForce", "840M", 1563, !1, !1], ["Nvidia", "GeForce", "GT 745M", 1549, !1, !1], ["Nvidia", "GeForce", "GTX 480M", 1541, !1, !1], ["Intel", "Iris Pro", "5200", 1536, !1, !1], ["Nvidia", "GeForce", "GTX 560M", 1435, !1, !1], ["Nvidia", "GeForce", "GT 650M", 1420, !1, !1], ["Nvidia", "GeForce", "830M", 1403, !1, !1], ["AMD", "Radeon", "R7 M260X", 1396, !1, !1], ["Nvidia", "Quadro", "4000", 1366, !0, !1], ["Nvidia", "Quadro", "K2000M", 1344, !1, !1], ["AMD", "Radeon", "R7 M265", 1329, !1, !1], ["Nvidia", "Quadro", "K1100M", 1326, !1, !1], ["AMD", "Radeon", "HD 8750M", 1276, !1, !1], ["Nvidia", "Quadro", "3000M", 1269, !1, !1], ["AMD", "Radeon", "HD 6670", 1240, !0, !1], ["Nvidia", "GeForce", "GT 640M ", 1225, !1, !1], ["AMD", "Radeon", "R7 M340", 1212, !1, !1], ["AMD", "Radeon", "HD 8690M", 1210, !1, !1], ["Intel", "HD Graphics", "530", 1202, !1, !1], ["AMD", "Radeon", "R7 M270", 1184, !1, !1], ["Nvidia", "GeForce", "GTX 460M", 1162, !1, !1], ["Nvidia", "GeForce", "920M", 1161, !1, !1], ["AMD", "Radeon", "R7 240", 1153, !0, !1], ["Nvidia", "GeForce", "GT 645M", 1151, !1, !1], ["Nvidia", "GeForce", "GT 740M", 1151, !1, !1], ["AMD", "Radeon", "HD 8730M", 1150, !1, !1], ["Nvidia", "GeForce", "825M", 1150, !1, !1], ["AMD", "Radeon", "R7 M360", 1122, !1, !1], ["AMD", "Radeon", "R6 M255DX", 1115, !1, !0], ["Nvidia", "Quadro", "2000M", 1076, !1, !1], ["AMD", "Radeon", "R5 M255", 1064, !1, !1], ["Nvidia", "GeForce", "GT 730M", 1061, !1, !1], ["AMD", "Radeon", "R7 M260", 1057, !1, !1], ["AMD", "Radeon", "HD 8650M", 1050, !1, !1], ["Intel", "HD Graphics", "6000", 1033, !1, !1], ["Nvidia", "GeForce", "GT 735M", 1023, !1, !1], ["Intel", "Iris Graphics", "6100", 1020, !1, !1], ["Intel", "HD Graphics", "5600", 991, !1, !1], ["Nvidia", "GeForce", "GT 555M", 922, !1, !1], ["AMD", "Radeon", "R5 M240", 921, !1, !1], ["AMD", "Radeon", "HD 8650G", 905, !1, !1], ["Nvidia", "Quadro", "K600", 900, !0, !1], ["Intel", "Iris Graphics", "5100", 878, !1, !1], ["AMD", "Radeon", "HD 6570", 864, !0, !1], ["Intel", "HD Graphics", "520", 857, !1, !1], ["AMD", "FirePro", "M4100", 857, !1, !1], ["Nvidia", "Quadro", "K1000M", 857, !1, !1], ["Nvidia", "GeForce", "GT 635M", 851, !1, !1], ["AMD", "Radeon", "R7 Kaveri", 851, !1, !1], ["AMD", "Radeon", "R5 M330", 848, !1, !1], ["Nvidia", "GeForce", "820M", 829, !1, !1], ["AMD", "Radeon", "HD 8670M", 829, !1, !1], ["Nvidia", "GeForce", "GT 625M", 827, !1, !1], ["AMD", "Radeon", "HD 7670M", 824, !1, !1], ["Nvidia", "GeForce", "GT 720M", 822, !1, !1], ["Nvidia", "GeForce", "GT 550M", 796, !1, !1], ["AMD", "Radeon", "HD 8550G", 792, !1, !1], ["AMD", "Radeon", "HD 7560D", 791, !0, !1], ["AMD", "Radeon", "HD 8570M", 790, !1, !1], ["Nvidia", "GeForce", "GT 620", 772, !0, !1], ["AMD", "Radeon", "R5 M230", 771, !1, !1], ["AMD", "Radeon", "R6 Kaveri", 770, !1, !1], ["Nvidia", "GeForce", "710M", 768, !1, !1], ["Nvidia", "Quadro", "K610M", 755, !1, !1], ["Nvidia", "Quadro", "1000M", 751, !1, !1], ["Intel", "HD Graphics", "515", 748, !1, !1], ["Nvidia", "GeForce", "GT 620M", 737, !1, !1], ["Nvidia", "GeForce", "GT 430", 735, !0, !1], ["Intel", "HD Graphics", "5000", 734, !1, !1], ["Nvidia", "GeForce", "GT 540M", 728, !1, !1], ["Nvidia", "GeForce", "GT 630M", 719, !1, !1], ["AMD", "Radeon", "HD 7620G", 716, !1, !1], ["Nvidia", "Quadro", "600", 710, !0, !1], ["Nvidia", "NVS", "5200M", 704, !1, !1], ["AMD", "Radeon", "HD 8470D", 670, !0, !1], ["Nvidia", "GeForce", "GT 630", 665, !0, !1], ["Intel", "HD Graphics", "5500", 663, !1, !1], ["Intel", "HD Graphics", "4600", 635, !1, !1], ["AMD", "Radeon", "HD 7610M", 605, !1, !1], ["AMD", "Radeon", "R5 Kaveri", 572, !1, !1], ["Intel", "HD Graphics", "4400", 571, !1, !1], ["AMD", "Radeon", "HD 7570M", 569, !1, !1], ["AMD", "Radeon", "HD 7550M", 569, !1, !1], ["Nvidia", "GeForce", "GT 525M", 545, !1, !1], ["AMD", "Radeon", "R5 Beema", 524, !1, !1], ["AMD", "Radeon", "HD 7500G", 512, !1, !1], ["AMD", "Radeon", "R4 Beema", 494, !1, !1], ["Intel", "HD Graphics", "4000", 480, !1, !1], ["Intel", "HD Graphics", "5300", 478, !1, !1], ["AMD", "Radeon", "HD 8610G", 475, !1, !1], ["AMD", "Radeon", "HD 8450G", 464, !1, !1], ["AMD", "Radeon", "HD 6530D", 452, !0, !1], ["AMD", "Radeon", "HD 6450", 450, !0, !1], ["AMD", "Radeon", "HD 7480D", 445, !0, !1], ["AMD", "Radeon", "R3 Beema", 432, !1, !1], ["AMD", "Radeon", "HD 6480G", 416, !1, !1], ["Nvidia", "GeForce", "GT 520M", 413, !1, !1], ["Nvidia", "GeForce", "GT 610", 406, !0, !1], ["AMD", "Radeon", "HD 8400", 401, !0, !1], ["Intel", "HD Graphics", "4200", 395, !1, !1], ["Nvidia", "GeForce", "GT 520", 389, !0, !1], ["AMD", "Radeon", "HD 8350G", 388, !1, !1], ["AMD", "Radeon", "HD 7470M", 384, !1, !1], ["Intel", "HD Graphics", "Haswell", 355, !1, !1], ["AMD", "Radeon", "HD 8330", 352, !0, !1], ["AMD", "Radeon", "HD 7420G", 343, !0, !1], ["AMD", "Radeon", "HD 8280", 328, !0, !1], ["AMD", "Radeon", "HD 7400G", 328, !0, !1], ["Intel", "HD Graphics", "2500", 318, !1, !1], ["AMD", "Radeon", "HD 8240", 290, !0, !1], ["Intel", "HD Graphics", "Ivy Bridge", 285, !1, !1], ["AMD", "Radeon", "HD 8250", 253, !0, !1], ["Intel", "HD Graphics", "Braswell", 233, !1, !1], ["AMD", "Radeon", "HD 8210", 227, !0, !1], ["AMD", "Radeon", "HD 7340", 224, !1, !1], ["AMD", "Radeon", "HD 7310", 192, !1, !1], ["Intel", "HD Graphics", "Bay Trail", 150, !1, !1], ["AMD", "Radeon", "HD 8180", 145, !0, !1]]
      , a = function() {
        for (var e = 0, a = r.length; a > e; e++) {
            var i = r[e]
              , s = i[0]
              , l = i[1]
              , h = i[2]
              , d = i[3]
              , u = i[4]
              , c = s + " " + l + " " + h
              , f = h
              , p = " (notebook)";
            u && (p = " (desktop)"),
            ("Intel" === s || "NVS" === l || "FirePro" === l || "Quadro" === l) && (f = l + " " + h);
            var m = o(c);
            t[m] = {
                rawScore: d,
                formattedScore: n(d),
                fullName: c,
                shortName: f,
                type: p,
                vendor: s.toLowerCase()
            }
        }
    }
      , i = function(e) {
        var t = e.replace(/\((R|TM)\)/, "");
        return t = t.replace("ANGLE", "").replace("Corporation ", "").replace(/Direct3D\w*/, "").replace(/vs_\w*/, "").replace(/ps_\w*/, "").replace(/[\(\)]/g, ""),
        t = t.replace("/PCIe/SSE2", ""),
        t = t.replace(/OpenGL \d*\.\d* compatibility/, ""),
        t.trim()
    }
      , o = function(e) {
        return e.toUpperCase()
    }
      , n = function(e) {
        for (var t = e.toString(), r = [], a = 0, i = 0, o = t.length; o > a; a++,
        i++) {
            var n = t[o - 1 - a];
            r[i] = n,
            a % 3 === 2 && o - 1 > a && (i += 1,
            r[i] = ",")
        }
        return r.reverse().join("")
    };
    this.detectGPU = function() {
        var r = null;
        if (void 0 === e) {
            e = "";
            try {
                if (void 0 !== window.WebGLRenderingContext) {
                    var a = document.createElement("canvas")
                      , n = a.getContext("webgl") || a.getContext("experimental-webgl");
                    if (void 0 !== n) {
                        var s = n.getExtension("WEBGL_debug_renderer_info");
                        if (void 0 !== s) {
                            var l = n.getParameter(s.UNMASKED_RENDERER_WEBGL)
                              , h = i(l);
                            !(h.toLowerCase().indexOf("geforce") >= 0 || h.toLowerCase().indexOf("quadro") >= 0) || h.toLowerCase().indexOf("nvidia") >= 0 || (h = "NVIDIA " + h),
                            e = h
                        }
                    }
                }
            } catch (d) {}
        }
        if ("" !== e) {
            var u = o(e);
            void 0 !== t[u] && (r = t[u])
        }
        return r
    }
    ,
    a()
};