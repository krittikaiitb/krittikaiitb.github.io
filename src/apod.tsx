import React, { useState, useEffect } from 'react';
import Image from 'next/image';
const toText = (html = '') => new DOMParser().parseFromString(html, 'text/html').body.textContent;
function Apod(){
    const [apod, setApod] = useState();
    useEffect(() => {
        //const url = (process.env.NEXT_PUBLIC_IS_STATIC)? "https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY" : "/api/apodAPI";
        const url = "https://science.nasa.gov/wp-json/wp/v2/apod-basic";
        fetch(url)
           .then((response) => {console.log(response); return response.json()})
           .then((data) => {
              console.log(data);
              setApod(data[0]);
           })
           .catch((err) => {
              console.log(err.message);
           });
     }, []);
    
     if (apod == undefined){
        return(<></>);
     }

    return (<div className="text-center col-md-12 mt-3">    
  <h3 className="mb-4">Astronomy Picture Of The Day, By NASA</h3>
  <div className="row bg-white shadow bg-light py-4">
    <div className="col-lg-6">
      {apod['media_type'] == 'video'? <iframe src={apod["url"]} width="100%" height="100%" frameBorder={0} /> :  <img
        src={apod['hdurl']}
        alt="Picture of the day"
        className="img-fluid shadow-lg w-100 rounded-lg"

        // placeholder="blur"
      />}
      
      
    </div>
    <div className="relative col-lg-6">
      <div className="h-full overflow-y-auto apod_text_block rounded-lg p-3 shadow-lg bg-white shadow bg-light md:absolute md:inset-0">
        <div className="container-fluid h1 cinzel">
          {apod['title']}
        </div>
        <div className="font-weight-light text-left">
          {toText(apod['explanation'])}
        </div>
        <div className="small text-right">
          <b className="badge">
            Credits:
            <a
              className="text-secondary"
              href="https://apod.nasa.gov/apod/"
              target="_blank"
              rel="noreferrer"
            >
              APOD
            </a>
          </b>
        </div>
      </div>
      <div className="d-md-none d-block card shadow-lg p-3 aboutCard">
        <div className="container-fluid h3 font-weight-light cinzel">
            {apod['title']}
        </div>
        <div className="lead small text-left">
            {toText(apod['explanation'])}
        </div>
        <div className="small text-right">
          <b className="badge">
            Credits:
            <a
              className="text-secondary"
              href="https://apod.nasa.gov/apod/"
              target="_blank"
            rel="noreferrer"
            >
              APOD
            </a>
          </b>
        </div>
      </div>
    </div>
  </div>
</div>)
}

export default Apod;