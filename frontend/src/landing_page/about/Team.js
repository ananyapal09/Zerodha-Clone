import React from "react";
function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className=" text-center">People</h1>
      </div>
      <div
        className="row p-5 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-3 text-center">
          <img
            src="media/pic.jpg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-5">Ananya Pal</h4>
          <h6>Founder</h6>
        </div>
        <div className="col-6 p-3">
          <p>
            Ananya launched this project as a personal challenge to dive deep
            into modern web development and product design. Inspired by
            minimalism and functionality, this clone reflects her passion for
            clean UX and frontend precision. An enthusiast of technology,
            finance, and startups.
            <p>
              She constantly seeks to merge aesthetics with performance. Outside
              of coding, you'll often find her exploring new ideas, or immersed
              in a good book. Building this clone is part of her journey to
              create impactful digital experiences.
            </p>
            <p>Connect on <a href="" style={{textDecoration:"none"}}>LinkedIn</a> /  <a href=""style={{textDecoration:"none"}}>GitHub</a></p>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
