"use client";

import {
  Position,
  ReactFlow,
  BezierEdge,
  StraightEdge,
  StepEdge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Internet,
  PaL,
  VCS,
  RPS,
  RDatabase,
  LearnAPIs,
  Auth,
  Caching,
  WS,
  Testing,
  CC,
  MaD,
  box,
  APISec,
  SD,
  SDA,
  AP,
  DesignDevPrin,
  CV,
  MB,
  SE,
  WebS,
  RTD,
  GraphQL,
  NoSQL,
  KV,
  BFS,
  MS,
  DU,
  BIK,
} from "@/app/components/CustomNodes2";
import { useState } from "react"; // Hapus useEffect dan useAuth
// import { EdgeDataFromDB, NodeDataFromDB } from "./types"; // Tidak digunakan
// import { useAuth } from "@/app/lib/context/AuthContext"; // Tidak digunakan
import Opinion from "@/app/components/Opinion";
import toast, { Toaster } from "react-hot-toast";

// Definisikan tipe data
type Node = {
  id: string;
  type?: string; // Opsional karena beberapa node tidak memiliki type
  data: { label: string; bg?: string };
  position: { x: number; y: number };
  style?: {
    background: string;
    color?: string;
    padding?: string;
    width?: string;
  };
  sourcePosition?: Position;
  targetPosition?: Position;
  parent_id?: string | null; // Jika kamu menyimpan struktur parent
};

type Edge = {
  id: string;
  source: string;
  target: string;
  type: string;
  animated?: boolean;
  sourceHandle?: string | null;
  targetHandle?: string | null;
};

type Roadmap4Props = {
  onProgressUpdate?: (done: number, total: number) => void;
};

// nodes dummy
export const dummyNodes: Node[] = [
  {
    id: "1",
    parent_id: null,
    data: { label: "Frontend" },
    position: { x: 218, y: -50 },
    sourcePosition: Position.Bottom,
    targetPosition: Position.Bottom,
    data: { label: "Frontend", bg: "#d1d5db" }, // Default pending
  },
  {
    id: "2",
    parent_id: null,
    data: { label: "Internet", bg: "#d1d5db" }, // Default pending
    position: { x: 242, y: 50 },
    type: "Internet",
  },
  {
    id: "3",
    data: { label: "How does the internet work?", bg: "#d1d5db" }, // Default pending
    position: { x: 450, y: -40 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    sourcePosition: Position.Left,
    targetPosition: Position.Left,
  },
  {
    id: "4",
    data: { label: "What is HTTP?", bg: "#d1d5db" }, // Default pending
    position: { x: 450, y: 30 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    sourcePosition: Position.Left,
    targetPosition: Position.Left,
  },
  {
    id: "5",
    data: { label: "What is Domain Name?", bg: "#d1d5db" }, // Default pending
    position: { x: 450, y: 80 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    sourcePosition: Position.Left,
    targetPosition: Position.Left,
  },
  {
    id: "6",
    data: { label: "What is hosting?", bg: "#d1d5db" }, // Default pending
    position: { x: 450, y: 130 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    sourcePosition: Position.Left,
    targetPosition: Position.Left,
  },
  {
    id: "7",
    data: { label: "DNS and how it works?", bg: "#d1d5db" }, // Default pending
    position: { x: 450, y: 180 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    sourcePosition: Position.Left,
    targetPosition: Position.Left,
  },
  {
    id: "8",
    data: { label: "Browsers and how they work?", bg: "#d1d5db" }, // Default pending
    position: { x: 450, y: 230 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    sourcePosition: Position.Left,
    targetPosition: Position.Left,
  },
  {
    id: "9",
    parent_id: null,
    data: { label: "HTML", bg: "#d1d5db" }, // Default pending
    position: { x: -50, y: 230 },
    type: "HTML", // Pastikan type ini sesuai dengan nodeTypes
  },
  {
    id: "10",
    parent_id: null,
    data: { label: "SEO Basics", bg: "#d1d5db" }, // Default pending
    position: { x: -75, y: 170 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    targetPosition: Position.Bottom,
    sourcePosition: Position.Bottom,
  },
  {
    id: "11",
    parent_id: null,
    data: { label: "Accessibility", bg: "#d1d5db" }, // Default pending
    position: { x: -75, y: 125 },
    style: { background: "#d1d5db", color: "black" }, // Default pending
    targetPosition: Position.Bottom,
    sourcePosition: Position.Bottom,
  },
];

// edges dummy
export const dummyEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    animated: true,
    type: "smoothstep",
    targetHandle: "top",
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    animated: true,
    type: "smoothstep",
    sourceHandle: "right",
  },
  {
    id: "e2-4",
    source: "2",
    target: "4",
    animated: true,
    type: "smoothstep",
    sourceHandle: "right",
  },
  {
    id: "e2-5",
    source: "2",
    target: "5",
    animated: true,
    type: "smoothstep",
    sourceHandle: "right",
  },
  {
    id: "e2-6",
    source: "2",
    target: "6",
    animated: true,
    type: "smoothstep",
    sourceHandle: "right",
  },
  {
    id: "e2-7",
    source: "2",
    target: "7",
    animated: true,
    type: "smoothstep",
    sourceHandle: "right",
  },
  {
    id: "e2-8",
    source: "2",
    target: "8",
    animated: true,
    type: "smoothstep",
    sourceHandle: "right",
  },
  {
    id: "e2-9",
    source: "2",
    target: "9",
    type: "bezier",
  },
  {
    id: "e2-10",
    source: "9",
    target: "10",
    animated: true,
    type: "smoothstep",
  },
  {
    id: "e2-11",
    source: "9",
    target: "11",
    animated: true,
    type: "smoothstep",
  },
];

const nodeTypes = {
  Internet,
  PaL, // Pastikan ini didefinisikan
  VCS, // dst.
  RPS,
  RDatabase,
  LearnAPIs,
  Auth,
  Caching,
  WS,
  Testing,
  CC,
  MaD,
  box,
  APISec,
  SD,
  SDA,
  AP,
  DesignDevPrin,
  CV,
  MB,
  SE,
  WebS,
  RTD,
  GraphQL,
  NoSQL,
  KV,
  BFS,
  MS,
  DU,
  BIK,
  // Tambahkan type HTML jika belum ada
  // HTML: HTMLComponent, // Ganti HTMLComponent dengan komponen node HTML kamu
};

const edgeTypes = {
  bezier: BezierEdge,
  straight: StraightEdge,
  step: StepEdge,
  smoothstep: StepEdge, // Tambahkan smoothstep jika belum didefinisikan di edgeTypes
};

// Warna berdasarkan status
const statusColorMap: Record<string, string> = {
  DONE: "#22c55e", // hijau
  IN_PROGRESS: "#eab308", // kuning
  SKIP: "#496b69", // hitam
  PENDING: "#d1d5db", // abu-abu default
};

const Roadmap4 = ({ onProgressUpdate }: Roadmap4Props) => {
  // Gunakan state lokal untuk nodes dan edges
  const [nodes, setNodes] = useState<Node[]>(() =>
    dummyNodes.map((node) => ({
      ...node,
      data: { ...node.data, bg: statusColorMap.PENDING }, // Set default bg
      style: node.type
        ? node.style
        : { ...node.style, background: statusColorMap.PENDING }, // Jika bukan custom type, gunakan style
    }))
  );
  const [edges] = useState<Edge[]>(dummyEdges); // Edges tidak berubah, jadi gunakan const
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] =
    useState<keyof typeof statusColorMap>("PENDING");
  // const { user } = useAuth(); // Tidak digunakan

  // Tidak ada useEffect atau fetch

  const onNodeClick = (event: React.MouseEvent, node: Node) => {
    event.preventDefault();
    setSelectedNode(node.id);
    setIsModalOpen(true);
  };

  const handleSubmit = async () => {
    // if (!user || !selectedNode) { // Tidak ada user
    if (!selectedNode) {
      alert("Node belum dipilih.");
      return;
    }
    // Simulasikan loading
    // setLoading(true); // Tidak ada loading state

    try {
      // Di sini kamu bisa menyimpan ke database jika diperlukan
      // await fetch(`/api/pencapaian`, { ... });

      // Update state nodes lokal untuk mengubah warna
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          if (node.id === selectedNode) {
            const newBg = statusColorMap[selectedStatus];
            return {
              ...node,
              data: { ...node.data, bg: newBg },
              style: node.type
                ? node.style
                : { ...node.style, background: newBg }, // Update style jika bukan custom type
            };
          }
          return node;
        })
      );

      // Hitung progress baru
      const total = nodes.length;
      const done = nodes.filter(
        (node) => node.data.bg === statusColorMap.DONE
      ).length;
      onProgressUpdate?.(done, total);

      toast.success("Progress berhasil disimpan!");
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error:", error);
      alert("Terjadi kesalahan saat menyimpan.");
    } finally {
      // setLoading(false); // Tidak ada loading state
    }
  };

  // Hitung progress untuk callback
  const totalNodes = nodes.length;
  const doneNodes = nodes.filter(
    (node) => node.data.bg === statusColorMap.DONE
  ).length;
  // Panggil callback jika jumlahnya berubah (mungkin perlu useEffect jika onProgressUpdate bisa berubah)
  // useEffect(() => {
  //   onProgressUpdate?.(doneNodes, totalNodes);
  // }, [doneNodes, totalNodes, onProgressUpdate]);

  // Panggil sekali saat render jika diperlukan
  onProgressUpdate?.(doneNodes, totalNodes);

  return (
    <>
      <div style={{ width: "100%", height: "100vh" }}>
        <Opinion />
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onNodeClick={onNodeClick}
          fitView
          style={{ background: "#f0f4f8" }}
        />
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm z-50">
          <div className="bg-white/80 p-6 rounded-lg shadow-xl w-96 border border-gray-200 backdrop-blur-lg">
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">
              Selesaikan Materi?
            </h2>
            <p className="mb-6 text-gray-600 font-medium">
              Node ID: <span className="text-blue-500">{selectedNode}</span>
            </p>
            <div className="mb-4">
              <label
                htmlFor="status"
                className="block text-gray-700 font-medium mb-2"
              >
                Pilih Status Materi
              </label>
              <select
                id="status"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-800"
                value={selectedStatus}
                onChange={(e) =>
                  setSelectedStatus(
                    e.target.value as keyof typeof statusColorMap
                  )
                }
              >
                <option value="PENDING">Pending</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="DONE">Done</option>
                <option value="SKIP">Skip</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                onClick={() => setIsModalOpen(false)}
              >
                Batal
              </button>
              <button
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors
                         disabled:bg-gray-400 disabled:cursor-not-allowed"
                onClick={handleSubmit}
                // disabled={loading} // Tidak ada loading state
              >
                {/* {loading ? ( // Tidak ada loading state
                  <>
                    <span className="animate-spin mr-2">&#9696;</span>
                    Memproses...
                  </>
                ) : ( */}
                Submit
                {/* )} */}
              </button>
            </div>
          </div>
        </div>
      )}
      <Toaster />
    </>
  );
};

export default Roadmap4;
