import { useEffect, useRef } from "react";

export default function Starfield() {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        const reduced = window
            .matchMedia("(prefers-reduced-motion: reduce)")
            .matches;
        let raf = 0;
        let w = 0;
        let h = 0;
        let stars = [];
        let orbs = [];
        let meteors = [];
        let lastMeteor = 0;
        let running = true;

        const sprite = document.createElement("canvas");
        sprite.width = sprite.height = 64;
        const sctx = sprite.getContext("2d");
        const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        g.addColorStop(0, "rgba(103,232,249,0.9)");
        g.addColorStop(0.35, "rgba(56,189,248,0.35)");
        g.addColorStop(1, "rgba(56,189,248,0)");
        sctx.fillStyle = g;
        sctx.fillRect(0, 0, 64, 64);

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = canvas.clientWidth;
            h = canvas.clientHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            init();
            if (reduced) drawStatic();
        }

        function init() {
            const count = Math.min(170, Math.floor((w * h) / 9000));
            stars = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: 0.4 + Math.random() * 1.3,
                a: 0.25 + Math.random() * 0.6,
                s: 0.4 + Math.random() * 1.6,
                p: Math.random() * Math.PI * 2,
                d: 0.002 + Math.random() * 0.012,
            }));
            orbs = Array.from({ length: 16 }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                s: 10 + Math.random() * 22,
                v: 0.06 + Math.random() * 0.16,
                a: 0.1 + Math.random() * 0.2,
            }));
        }

        function drawStatic() {
            ctx.clearRect(0, 0, w, h);
            for (const st of stars) {
                ctx.globalAlpha = st.a;
                ctx.fillStyle = "#E2E8F0";
                ctx.beginPath();
                ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                ctx.fill();
            }
            for (const o of orbs) {
                ctx.globalAlpha = o.a;
                ctx.drawImage(sprite, o.x - o.s / 2, o.y - o.s / 2, o.s, o.s);
            }
            ctx.globalAlpha = 1;
        }

        function frame(now) {
            if (!running) return;
            ctx.clearRect(0, 0, w, h);

            for (const st of stars) {
                st.p += 0.012 * st.s;
                st.x -= st.d;
                if (st.x < -2) st.x = w + 2;
                const tw = 0.55 + 0.45 * Math.sin(st.p);
                ctx.globalAlpha = st.a * tw;
                ctx.fillStyle = tw > 0.85 ? "#BAE6FD" : "#E2E8F0";
                ctx.beginPath();
                ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
                ctx.fill();
            }

            for (const o of orbs) {
                o.y -= o.v;
                o.x += Math.sin(o.y * 0.01) * 0.08;
                if (o.y < -40) {
                    o.y = h + 40;
                    o.x = Math.random() * w;
                }
                ctx.globalAlpha = o.a;
                ctx.drawImage(sprite, o.x - o.s / 2, o.y - o.s / 2, o.s, o.s);
            }

            if (now - lastMeteor > 5000 + Math.random() * 6000) {
                meteors.push({
                    x: w * (0.2 + Math.random() * 0.7),
                    y: -20,
                    vx: -(1.6 + Math.random() * 1.4),
                    vy: 3 + Math.random() * 2.2,
                    life: 0,
                    max: 60 + Math.random() * 30,
                });
                lastMeteor = now;
            }
            meteors = meteors.filter((m) => m.life < m.max);
            for (const m of meteors) {
                m.life++;
                m.x += m.vx;
                m.y += m.vy;
                const t = m.life / m.max;
                const fade = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
                const grad = ctx.createLinearGradient(
                    m.x,
                    m.y,
                    m.x - m.vx * 14,
                    m.y - m.vy * 14,
                );
                grad.addColorStop(0, `rgba(186,230,253,${0.7 * fade})`);
                grad.addColorStop(1, "rgba(186,230,253,0)");
                ctx.globalAlpha = 1;
                ctx.strokeStyle = grad;
                ctx.lineWidth = 1.4;
                ctx.beginPath();
                ctx.moveTo(m.x, m.y);
                ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14);
                ctx.stroke();
            }

            ctx.globalAlpha = 1;
            raf = requestAnimationFrame(frame);
        }

        resize();
        window.addEventListener("resize", resize);
        const onVisibility = () => {
            if (reduced) return;
            if (document.hidden) {
                running = false;
                cancelAnimationFrame(raf);
            } else {
                running = true;
                raf = requestAnimationFrame(frame);
            }
        };
        document.addEventListener("visibilitychange", onVisibility);
        if (!reduced) raf = requestAnimationFrame(frame);

        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("resize", resize);
            document.removeEventListener("visibilitychange", onVisibility);
        };
    }, []);

    return (
        <canvas
            ref={ref}
            aria-hidden="true"
            data-testid="starfield-canvas"
            className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        />
    );
}
