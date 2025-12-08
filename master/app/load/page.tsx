import Image from "next/image";
import Link from "next/link";
import React from "react";

function page() {
  return (
    <div className="lcon">
      <Image
        className="background_img"
        src={"/Load_background_img.png"}
        alt="Error"
        width={1000}
        height={1000}
      />
      <div className="load">
        <div className="b-1">
          <Link href={"/"}>
            <button className="btn-3">Back</button>
          </Link>
          <Link href={"/level-1"}>
            <button className="btn-3">level-1</button>
          </Link>
          <Link href={"/level-2"}>
            <button className="btn-3">level-2</button>
          </Link>
          <button className="btn-3">level-3</button>
          <button className="btn-3">level-4</button>
          <button className="btn-3">level-5</button>
        </div>
        <div className="btns-2">
          <button className="btn-3">level-6</button>
          <button className="btn-3">level-7</button>
          <button className="btn-3">level-8</button>
          <button className="btn-3">level-9</button>
          <button className="btn-3">level-10</button>
        </div>
      </div>
    </div>
  );
}

export default page;
