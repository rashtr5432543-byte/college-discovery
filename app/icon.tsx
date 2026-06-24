import { ImageResponse } from "next/og";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          backgroundColor: "#2563EB",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 6,
        }}
      >
        <span
          style={{
            color: "white",
            fontWeight: 700,
            fontSize: 18,
            fontFamily: "Arial",
          }}
        >
          CD
        </span>
      </div>
    ),
    { width: 32, height: 32 }
  );
}
