"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { IconPlus, IconMinus } from "@tabler/icons-react";
import { PinMaker } from "./PinMaker";

interface BuffetCanvasProps {
    mapImage: string;
    stations: Pick<Station, "id" | "label" | "kind" | "x" | "y">[];
    activeStationId: string | null;
    onSelectStation: (id: string) => void;
}

const MIN_SCALE = 0.5;
const MAX_SCALE = 3;

export function BuffetCanvas ({
    mapImage,
    stations,
    activeStationId,
    onSelectStation,
}: BuffetCanvasProps) {
    const [scale, setScale] = useState(1);
    const [tx, setTx] = useState(0);
    const [ty, setTy] = useState(0);

    const pointers = useRef(new Map<number, {x: number; y:  number }>());
    const lastPinchDistance = useRef<number | null>(null);
    const lastPanPoint = useRef<{ x: number; y: number}>(null);

    const clampScale = (value: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, value));
    const zoomBy = (factor: number) => setScale((s) => clampScale(s * factor));

    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        zoomBy(e.deltaY > 0 ? 0.9 : 1.1);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
        if (!pointers.current.has(e.pointerId)) return;
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY});

        if (pointers.current.size)
    }
} 