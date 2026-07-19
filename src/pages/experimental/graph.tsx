import * as d3 from "d3";
import { useEffect, useRef, useState } from "react";

//this is a simple workbench with drag and drop shapes and context menu. This file is only a concept of a ffuture functioonaltiy
// no current development is foreseen until. Th purpose will fit the requirements of the project


function getRandomColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}

function trianglePoints(x: number, y: number, size: number) {
    const h = size * Math.sqrt(3) / 2;
    return [
        [x, y - h / 2],
        [x - size / 2, y + h / 2],
        [x + size / 2, y + h / 2]
    ].map(p => p.join(",")).join(" ");
}

export function WorkBench() {
    const shapesRef = useRef<any[]>([]);
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const svg = d3.select(svgRef.current);

        function drag(simShape) {
            return d3.drag<SVGElement, unknown>()
                .on("start", function (this: SVGElement) {
                    d3.select(this).raise().attr("stroke", "black");
                })
                .on("drag", function (this: SVGAElement, event) {
                    if (simShape.type === "rect") {
                        d3.select(this)
                            .attr("x", simShape.x = event.x - simShape.width / 2)
                            .attr("y", simShape.y = event.y - simShape.height / 2);
                    } else if (simShape.type === "ellipse") {
                        d3.select(this)
                            .attr("cx", simShape.x = event.x)
                            .attr("cy", simShape.y = event.y);
                    } else if (simShape.type === "triangle") {
                        simShape.x = event.x;
                        simShape.y = event.y;
                        d3.select(this)
                            .attr("points", trianglePoints(simShape.x, simShape.y, simShape.size));
                    }
                })
                .on("end", function (this: SVGAElement) {
                    d3.select(this).attr("stroke", null);
                });
        }



        // Initial render
        svg.selectAll("*").remove();
        shapesRef.current.forEach(shape => {
            if (shape.type === "rect") {
                svg.append("rect")
                    .attr("x", shape.x)
                    .attr("y", shape.y)
                    .attr("width", shape.width)
                    .attr("height", shape.height)
                    .attr("fill", shape.fill)
                    .call(drag(shape))
                    .on("contextmenu", (event) => handleContextMenu(event, shape.id));
            } else if (shape.type === "ellipse") {
                svg.append("ellipse")
                    .attr("cx", shape.x)
                    .attr("cy", shape.y)
                    .attr("rx", shape.rx)
                    .attr("ry", shape.ry)
                    .attr("fill", shape.fill)
                    .call(drag(shape))
                    .on("contextmenu", (event) => handleContextMenu(event, shape.id));
            } else if (shape.type === "triangle") {
                svg.append("polygon")
                    .attr("points", trianglePoints(shape.x, shape.y, shape.size))
                    .attr("fill", shape.fill)
                    .call(drag(shape))
                    .on("contextmenu", (event) => handleContextMenu(event, shape.id))
                    .call(drag(shape));
            }
        });
    }, []);



    function handleContextMenu(event: React.MouseEvent, shapeId: number | null) {
        event.preventDefault();
        console.log("Context menu for shape:", shapeId);
        setContextMenu({
            visible: true,
            x: event.clientX,
            y: event.clientY,
            shapeId: shapeId
        });
    }
    // Add shape to canvas and make it draggable
    function handlePanelDragStart(type: string, e: React.DragEvent) {
        e.dataTransfer.setData("shape-type", type);
    }

    function handleCanvasDrop(e: React.DragEvent) {
        e.preventDefault();
        const type = e.dataTransfer.getData("shape-type");
        const rect = svgRef.current!.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        let newShape;
        if (type === "rect") {
            newShape = {
                id: Date.now(),
                type: "rect",
                x: x - 40,
                y: y - 25,
                width: 80,
                height: 50,
                fill: getRandomColor()
            };
        } else if (type === "ellipse") {
            newShape = {
                id: Date.now(),
                type: "ellipse",
                x,
                y,
                rx: 40,
                ry: 25,
                fill: getRandomColor()
            };
        } else if (type === "triangle") {
            newShape = {
                id: Date.now(),
                type: "triangle",
                x,
                y,
                size: 60,
                fill: getRandomColor()
            };
        }
        shapesRef.current.push(newShape);
        // Re-render shapes
        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();
        shapesRef.current.forEach(shape => {
            if (shape.type === "rect") {
                svg.append("rect")
                    .attr("x", shape.x)
                    .attr("y", shape.y)
                    .attr("width", shape.width)
                    .attr("height", shape.height)
                    .attr("fill", shape.fill)
                    .on("contextmenu", (event) => handleContextMenu(event, shape.id))
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        d3.select(this)
                            .attr("x", shape.x = event.x - shape.width / 2)
                            .attr("y", shape.y = event.y - shape.height / 2);
                    }));
            } else if (shape.type === "ellipse") {
                svg.append("ellipse")
                    .attr("cx", shape.x)
                    .attr("cy", shape.y)
                    .attr("rx", shape.rx)
                    .attr("ry", shape.ry)
                    .attr("fill", shape.fill)
                    .on("contextmenu", (event) => handleContextMenu(event, shape.id))
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        d3.select(this)
                            .attr("cx", shape.x = event.x)
                            .attr("cy", shape.y = event.y);
                    }));
            } else if (shape.type === "triangle") {
                svg.append("polygon")
                    .attr("points", trianglePoints(shape.x, shape.y, shape.size))
                    .attr("fill", shape.fill)
                     .on("contextmenu", (event) => handleContextMenu(event, shape.id))
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        shape.x = event.x;
                        shape.y = event.y;
                        d3.select(this)
                            .attr("points", trianglePoints(shape.x, shape.y, shape.size));
                    }));
            }
        });
    }

    function handleCanvasDragOver(e: React.DragEvent) {
        e.preventDefault();
    }

    function handleDrag(event: d3.D3DragEvent<SVGAElement, unknown, unknown>) {
        event.preventDefault();
        const shape = shapesRef.current.find(s => s.id === contextMenu.shapeId);
        if (!shape) {console.log("Shape not found"); return;}
        console.log("Dragging shape:", shape.id);
        shape.x = event.x;
        shape.y = event.y;
        d3.select(svgRef.current)
            .selectAll("*")
            .remove();
        shapesRef.current.forEach(shape => {
            if (shape.type === "rect") {
                d3.select(svgRef.current)
                    .append("rect")
                    .attr("x", shape.x)
                    .attr("y", shape.y)
                    .attr("width", shape.width)
                    .attr("height", shape.height)
                    .attr("fill", shape.fill)
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        d3.select(this)
                            .attr("x", shape.x = event.x - shape.width / 2)
                            .attr("y", shape.y = event.y - shape.height / 2);
                    }));
            } else if (shape.type === "ellipse") {
                d3.select(svgRef.current)
                    .append("ellipse")
                    .attr("cx", shape.x)
                    .attr("cy", shape.y)
                    .attr("rx", shape.rx)
                    .attr("ry", shape.ry)
                    .attr("fill", shape.fill)
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        d3.select(this)
                            .attr("cx", shape.x = event.x)
                            .attr("cy", shape.y = event.y);
                    }));
            } else if (shape.type === "triangle") {
                d3.select(svgRef.current)
                    .append("polygon")
                    .attr("points", trianglePoints(shape.x, shape.y, shape.size))
                    .attr("fill", shape.fill)
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        shape.x = event.x;
                        shape.y = event.y;
                        d3.select(this)
                            .attr("points", trianglePoints(shape.x, shape.y, shape.size));
                    }));
            }
        });
    }

    // Add missing state and handlers for context menu


    const [contextMenu, setContextMenu] = useState({
        visible: false,
        x: 0,
        y: 0,
        shapeId: null as number | null
    });

    function handleDeleteShape(shapeId: number | null) {
        if (shapeId == null) return;
        shapesRef.current = shapesRef.current.filter(s => s.id !== shapeId);
        setContextMenu({ ...contextMenu, visible: false });
        // Re-render shapes
        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();
        shapesRef.current.forEach(shape => {
            // ... (same rendering logic as above)
            if (shape.type === "rect") {
                svg.append("rect")
                    .attr("x", shape.x)
                    .attr("y", shape.y)
                    .attr("width", shape.width)
                    .attr("height", shape.height)
                    .attr("fill", shape.fill)
                    .on("contextmenu", (event) => handleContextMenu(event, shape.id))
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        d3.select(this)
                            .attr("x", shape.x = event.x - shape.width / 2)
                            .attr("y", shape.y = event.y - shape.height / 2);
                    }));
            } else if (shape.type === "ellipse") {
                svg.append("ellipse")
                    .attr("cx", shape.x)
                    .attr("cy", shape.y)
                    .attr("rx", shape.rx)
                    .attr("ry", shape.ry)
                    .attr("fill", shape.fill)
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        d3.select(this)
                            .attr("cx", shape.x = event.x)
                            .attr("cy", shape.y = event.y);
                    }));
            } else if (shape.type === "triangle") {
                svg.append("polygon")
                    .attr("points", trianglePoints(shape.x, shape.y, shape.size))
                    .attr("fill", shape.fill)
                    .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                        shape.x = event.x;
                        shape.y = event.y;
                        d3.select(this)
                            .attr("points", trianglePoints(shape.x, shape.y, shape.size));
                    }));
            }
        });
    }

    function handleChangeColor(shapeId: number | null) {
        if (shapeId == null) return;
        const shape = shapesRef.current.find(s => s.id === shapeId);
        if (shape) {
            shape.fill = getRandomColor();
            setContextMenu({ ...contextMenu, visible: false });
            // Re-render shapes
            const svg = d3.select(svgRef.current);
            svg.selectAll("*").remove();
            shapesRef.current.forEach(shape => {
                // ... (same rendering logic as above)
                if (shape.type === "rect") {
                    svg.append("rect")
                        .attr("x", shape.x)
                        .attr("y", shape.y)
                        .attr("width", shape.width)
                        .attr("height", shape.height)
                        .attr("fill", shape.fill)
                        .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                            d3.select(this)
                                .attr("x", shape.x = event.x - shape.width / 2)
                                .attr("y", shape.y = event.y - shape.height / 2);
                        }));
                } else if (shape.type === "ellipse") {
                    svg.append("ellipse")
                        .attr("cx", shape.x)
                        .attr("cy", shape.y)
                        .attr("rx", shape.rx)
                        .attr("ry", shape.ry)
                        .attr("fill", shape.fill)
                        .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                            d3.select(this)
                                .attr("cx", shape.x = event.x)
                                .attr("cy", shape.y = event.y);
                        }));
                } else if (shape.type === "triangle") {
                    svg.append("polygon")
                        .attr("points", trianglePoints(shape.x, shape.y, shape.size))
                        .attr("fill", shape.fill)
                        .call(d3.drag().on("drag", function (this: SVGAElement, event) {
                            shape.x = event.x;
                            shape.y = event.y;
                            d3.select(this)
                                .attr("points", trianglePoints(shape.x, shape.y, shape.size));
                        }));
                }
            });
        }
    }

    // Optionally, add logic to show context menu on right-click (not implemented in original code)

    return (
        <div style={{ display: "flex", height: 600 }}>
            <div style={{
                width: 120,
                borderRight: "1px solid #ccc",
                padding: 16,
                display: "flex",
                flexDirection: "column",
                gap: 24,
                background: "#f9f9f9"
            }}>
                <h3>Panel</h3>
                <div
                    draggable
                    onDragStart={e => handlePanelDragStart("rect", e)}
                    style={{
                        width: 60, height: 40, background: "#4e79a7", margin: "0 auto", cursor: "grab", borderRadius: 4
                    }}
                    title="Rectangle"
                />
                <div
                    draggable
                    onDragStart={e => handlePanelDragStart("ellipse", e)}
                    style={{
                        width: 60, height: 40, background: "#f28e2b", margin: "0 auto", cursor: "grab", borderRadius: "50%"
                    }}
                    title="Oval"
                />
                <div
                    draggable
                    onDragStart={e => handlePanelDragStart("triangle", e)}
                    style={{
                        width: 60, height: 40, background: "#e15759", margin: "0 auto", cursor: "grab",
                        clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)"
                    }}
                    title="Triangle"
                />
            </div>
            {/* Context Menu */}
            {contextMenu.visible && (
                <div
                    style={{
                        position: "absolute",
                        top: contextMenu.y,
                        left: contextMenu.x,
                        background: "#fff",
                        border: "1px solid #ccc",
                        borderRadius: 4,
                        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                        zIndex: 10,
                        minWidth: 120,
                        padding: 8
                    }}
                >
                    <div style={{ fontWeight: "bold", marginBottom: 8 }}>Figure Menu</div>
                    <button style={{ width: "100%", marginBottom: 4 }} onClick={() => handleDeleteShape(contextMenu.shapeId)}>Delete</button>
                    <button style={{ width: "100%" }} onClick={() => handleChangeColor(contextMenu.shapeId)}>Change Color</button>
                </div>
            )}
            <div style={{ flex: 1, position: "relative" }}>
                {/* <h1 style={{ marginLeft: 16 }}>Work Bench</h1>*/}
                <svg
                    ref={svgRef}
                    id="d3-canvas"
                    width={800}
                    height={600}
                    style={{ border: "1px solid #ccc", background: "#fff" }}
                    onDrop={handleCanvasDrop}
                    onDragOver={handleCanvasDragOver}
                    onDrag={handleDrag}
                ></svg>
            </div>
        </div>
    );
}