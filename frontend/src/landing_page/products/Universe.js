import React from "react";

function Universe() {
  const platforms = [
    {
      src: "media/Copy of smallcaseLogo.png",
      alt: "Smallcase",
      desc: "Thematic investment platform",
    },
    {
      src: "media/Copy of streakLogo.png",
      alt: "Streak",
      desc: "Algo & strategy platform",
    },
    {
      src: "media/Copy of sensibullLogo.svg",
      alt: "Sensibull",
      desc: "Option trading platform",
    },
    {
      src: "media/Copy of zerodhaFundhouse.png",
      alt: "Zerodha Fund House",
      desc: "Asset management",
    },
    {
      src: "media/Copy of goldenpiLogo.png",
      alt: "GoldenPi",
      desc: "Bonds trading platform",
    },
    {
      src: "media/Copy of dittoLogo.png",
      alt: "Ditto",
      desc: "Insurance",
    },
  ];

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h1 className="fw-bold">The Zerodha Universe</h1>
        <p className="text-muted">
          Extend your trading and investment experience even further with our partner platforms
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {platforms.map((item, idx) => (
          <div key={idx} className="col-6 col-md-4 d-flex flex-column align-items-center">
            <div
              className="d-flex align-items-center justify-content-center"
              style={{
                height: "100px",
                width: "140px",
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                style={{
                  maxHeight: "80px",
                  maxWidth: "120px",
                  objectFit: "contain",
                }}
              />
            </div>
            <p className="text-muted text-center" style={{ minHeight: "40px" }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <button className="btn btn-primary px-4 py-2 fs-5">Signup Now</button>
      </div>
    </div>
  );
}

export default Universe;
