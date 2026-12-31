"use client";

import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/data/sections";

export function Header() {
    const [open, setOpen] = useState(false);
    const [current, setCurrent] = useState("");
    const burger = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const mark = () => {
            const atEnd =
                innerHeight + scrollY >=
                document.documentElement.scrollHeight - 4;
            const passed = SECTIONS.filter(
                (s) =>
                    document.getElementById(s.id)!.getBoundingClientRect().top <
                    innerHeight * 0.4,
            );
            // phần không có trong menu thì sáng mục menu đứng ngay trước nó
            setCurrent(
                (atEnd ? SECTIONS.at(-1) : passed.findLast((s) => s.nav))?.id ??
                    "",
            );
        };
        mark();
        addEventListener("scroll", mark, { passive: true });
        return () => removeEventListener("scroll", mark);
    }, []);

    useEffect(() => {
        if (!open) return;
        const key = (e: KeyboardEvent) => {
            if (e.key !== "Escape") return;
            setOpen(false);
            burger.current?.focus();
        };
        addEventListener("keydown", key);
        return () => removeEventListener("keydown", key);
    }, [open]);

    return (
        <header className="top">
            <a className="brand" href="#top" aria-label="Về đầu trang">
                <svg viewBox="0 0 400 400" aria-hidden="true">
                    <use href="#emblem" />
                </svg>
                <span>Phạm Đức Đạt</span>
            </a>
            <button
                ref={burger}
                className="burger"
                aria-expanded={open}
                aria-controls="nav"
                onClick={() => setOpen(!open)}
            >
                {open ? "Đóng" : "Menu"}
            </button>
            <nav id="nav" aria-label="Chính" className={open ? "open" : ""}>
                {SECTIONS.map(
                    (s, i) =>
                        s.nav && (
                            <a
                                key={s.id}
                                href={`#${s.id}`}
                                className={s.id === current ? "on" : ""}
                                aria-current={
                                    s.id === current ? "true" : undefined
                                }
                                onClick={() => setOpen(false)}
                            >
                                <i>0{i + 1}</i>
                                {s.nav}
                            </a>
                        ),
                )}
            </nav>
        </header>
    );
}
