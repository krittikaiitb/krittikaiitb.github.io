import React from "react";
import Link from 'next/link';

// code for picture card
interface CardProps{
    name: string;
    link: string;
    img?: string;
}

interface ResourceCardProps{
    name: string;
    link: string;
    img?: string;
}

function Card({name, link, img="/img/team/default_profile.png"}: CardProps){
    return(
      <div className="mb-4 mx-auto" style={{width:"90%"}}>
        <Link href={link} target="_blank" className="text-decoration-none text-reset">
            <div className="card border-0 shadow bg-light">
                {/* <img src={img} className="card-img-top" alt="..."/> */}
                <div className="card-body text-center">
                    <h6 className="card-title mb-0">{name}</h6>
                </div>
            </div>
        </Link>
      </div>
    )
}

function ResourceCard({name, link, img="/img/team/default_profile.png"}: ResourceCardProps){
    return(
      <div className="col-md-4 mb-4">
        <Link href={link} target="_blank" className="text-decoration-none text-reset">
            <div className="card border-0 shadow bg-light">
                <img src={img} className="card-img-top" alt="..."/>
                <div className="card-body text-center">
                    <h6 className="card-title mb-0">{name}</h6>
                </div>
            </div>
        </Link>
      </div>
    )
}

export interface VideoNumProps{
    name:string;
    img?: string;
    videos: {name:string; link:string; img:string;}[];
    members: {name:string; pdf:string;}[];
}

interface NumModal {
num: VideoNumProps;
onClose: () => void;
}

export default function VideoModalBox({ num, onClose }: NumModal) {
return (
    <div className="modal-overlay" onClick={onClose} style={{position: "fixed",inset: 0, zIndex: 9999}}>
        <div className="modal-content" onClick={(e)=>e.stopPropagation()}>
            <div className="bg-white shadow bg-light" style={{display: "block",zIndex:1, position:"fixed", top:"50%", left:"50%", transform:"translate(-50%,-50%)",width:"90vw",maxWidth:"800px", maxHeight:"85vh", overflow: "auto"}}>
                <div className="overflow-hidden" style={{ padding:"2px 16px"}}>
                    <nav className="px-1 py-3">
                        <button onClick={onClose} className="px-3 py-1 rounded" style={{float:"right"}}>✕</button>
                    </nav>

                    <div>
                        <br></br>
                            {/* <h4 className="font-semibold" style={{textAlign:"center"}}>{num.name}</h4> */}
                        <br></br>

                        {/* <div style={{display:"flex",alignItems:"flex-start",gap:"1rem"}}> */}
                            <div className="justify-content-center" style={{flex:1,display:"flex",flexDirection:"row",gap:"1rem"}}>
                                {num.videos.map((p,i) => (<ResourceCard key={i} name={`${p.name} video`} link={p.link} img={p.img}></ResourceCard>))}
                            </div>
                            <div style={{flex:1,display:"flex",flexDirection:"column",gap:"1rem"}}>
                                {num.members.map((p,i) => (<Card key={i} name={`${p.name}'s report`} link={p.pdf}></Card>))}
                            </div>
                        {/* </div> */}

                    </div>
                    
                </div>
            </div>
        </div>
    </div>
);
}


    
