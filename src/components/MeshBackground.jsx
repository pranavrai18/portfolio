import { useEffect, useRef } from "react";

export default function MeshBackground() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        let animationId;
        let nodes = [];
        let mouse = { x: -1000, y: -1000 };
        const MOUSE_RADIUS = 200;
        const CONNECTION_DIST = 160;
        const NODE_COUNT_FACTOR = 8000; // lower = more nodes

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const createNodes = () => {
            nodes = [];
            const count = Math.floor(
                (canvas.width * canvas.height) / NODE_COUNT_FACTOR
            );
            for (let i = 0; i < count; i++) {
                const layerChance = Math.random();
                // Assign nodes to "layers" for a neural-net feel
                let layer, color, radius;
                if (layerChance < 0.15) {
                    // Large accent nodes
                    layer = 2;
                    color = { r: 0, g: 212, b: 255 }; // cyan accent
                    radius = Math.random() * 2.5 + 2;
                } else if (layerChance < 0.35) {
                    // Medium purple nodes
                    layer = 1;
                    color = { r: 124, g: 58, b: 237 }; // purple
                    radius = Math.random() * 1.8 + 1.2;
                } else {
                    // Small dim nodes
                    layer = 0;
                    color = { r: 148, g: 163, b: 184 }; // slate
                    radius = Math.random() * 1.2 + 0.5;
                }

                nodes.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.3,
                    vy: (Math.random() - 0.5) * 0.3,
                    radius,
                    baseRadius: radius,
                    layer,
                    color,
                    pulseOffset: Math.random() * Math.PI * 2,
                    pulseSpeed: Math.random() * 0.015 + 0.005,
                });
            }
        };

        let time = 0;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            time += 1;

            // Update positions
            nodes.forEach((n) => {
                n.x += n.vx;
                n.y += n.vy;

                // Wrap around edges
                if (n.x < -20) n.x = canvas.width + 20;
                if (n.x > canvas.width + 20) n.x = -20;
                if (n.y < -20) n.y = canvas.height + 20;
                if (n.y > canvas.height + 20) n.y = -20;

                // Mouse interaction — push nodes away gently, pull accent nodes closer
                const dx = n.x - mouse.x;
                const dy = n.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < MOUSE_RADIUS) {
                    const force = (1 - dist / MOUSE_RADIUS) * 0.8;
                    if (n.layer === 2) {
                        // Accent nodes get attracted slightly
                        n.vx -= (dx / dist) * force * 0.15;
                        n.vy -= (dy / dist) * force * 0.15;
                    } else {
                        // Other nodes get repelled
                        n.vx += (dx / dist) * force * 0.15;
                        n.vy += (dy / dist) * force * 0.15;
                    }
                    // Enlarge near mouse
                    n.radius = n.baseRadius * (1 + force * 0.8);
                } else {
                    n.radius += (n.baseRadius - n.radius) * 0.05;
                }

                // Damping
                n.vx *= 0.995;
                n.vy *= 0.995;

                // Subtle pulse
                const pulse =
                    Math.sin(time * n.pulseSpeed + n.pulseOffset) * 0.3 + 0.7;
                n._displayRadius = n.radius * (0.85 + pulse * 0.15);
            });

            // Draw connections
            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < CONNECTION_DIST) {
                        const opacity = (1 - dist / CONNECTION_DIST) * 0.25;

                        // Connection near mouse glows brighter
                        const midX = (a.x + b.x) / 2;
                        const midY = (a.y + b.y) / 2;
                        const mDx = midX - mouse.x;
                        const mDy = midY - mouse.y;
                        const mDist = Math.sqrt(mDx * mDx + mDy * mDy);
                        const mouseBoost =
                            mDist < MOUSE_RADIUS
                                ? (1 - mDist / MOUSE_RADIUS) * 0.5
                                : 0;

                        // Color based on connecting node types
                        let lineColor;
                        if (a.layer === 2 || b.layer === 2) {
                            lineColor = `rgba(0, 212, 255, ${opacity + mouseBoost})`;
                        } else if (a.layer === 1 || b.layer === 1) {
                            lineColor = `rgba(124, 58, 237, ${opacity * 0.7 + mouseBoost * 0.6})`;
                        } else {
                            lineColor = `rgba(148, 163, 184, ${opacity * 0.4 + mouseBoost * 0.3})`;
                        }

                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth =
                            0.5 + mouseBoost * 1.5 + (a.layer + b.layer) * 0.1;
                        ctx.stroke();
                    }
                }
            }

            // Draw nodes
            nodes.forEach((n) => {
                const { r, g, b } = n.color;
                const pulse =
                    Math.sin(time * n.pulseSpeed + n.pulseOffset) * 0.3 + 0.7;
                const alpha =
                    n.layer === 2
                        ? 0.7 + pulse * 0.3
                        : n.layer === 1
                          ? 0.5 + pulse * 0.2
                          : 0.25 + pulse * 0.15;

                // Glow for accent nodes
                if (n.layer === 2) {
                    ctx.beginPath();
                    ctx.arc(n.x, n.y, n._displayRadius * 3, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.1})`;
                    ctx.fill();
                }

                ctx.beginPath();
                ctx.arc(n.x, n.y, n._displayRadius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                ctx.fill();
            });

            // Data pulse animation — traveling dots along connections
            if (time % 120 < 2 || time % 80 < 2) {
                // Occasionally draw a "signal" traveling between two accent nodes
                const accentNodes = nodes.filter((n) => n.layer === 2);
                if (accentNodes.length >= 2) {
                    const a =
                        accentNodes[
                            Math.floor(Math.random() * accentNodes.length)
                        ];
                    const b =
                        accentNodes[
                            Math.floor(Math.random() * accentNodes.length)
                        ];
                    const progress = (time % 60) / 60;
                    const px = a.x + (b.x - a.x) * progress;
                    const py = a.y + (b.y - a.y) * progress;

                    ctx.beginPath();
                    ctx.arc(px, py, 2, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0, 212, 255, 0.8)`;
                    ctx.fill();

                    ctx.beginPath();
                    ctx.arc(px, py, 6, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(0, 212, 255, 0.15)`;
                    ctx.fill();
                }
            }

            animationId = requestAnimationFrame(draw);
        };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        const handleMouseLeave = () => {
            mouse.x = -1000;
            mouse.y = -1000;
        };

        resize();
        createNodes();
        draw();

        window.addEventListener("resize", () => {
            resize();
            createNodes();
        });
        window.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <div className="mesh-bg" aria-hidden="true">
            <canvas ref={canvasRef} className="mesh-bg__canvas" />
            <div className="mesh-bg__vignette" />
        </div>
    );
}
