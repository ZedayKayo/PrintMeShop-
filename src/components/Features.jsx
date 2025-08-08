import featuresData from "../data/featuresData"
import '/src/styles/Features.css'
function Features () {
    
    console.log(`Features : \n ${JSON.stringify(featuresData)}`)

    return (
        <div className="features container py-5 feature-slider-container">
            <div className="feature-track">
                {[...featuresData, ...featuresData].map((feature, index) => (
                    <Feature key={index} {...feature} />
                ))}
            </div>
        </div>
    )
}

function Feature (props) {
    return( 
        <div className="feature-card ">
            <div className="d-flex align-items-center p-3 border rounded shadow-sm bg-light h-100">
                <img
                src={props.icon}
                width="45"
                alt={props.title+" icon"}
                className="me-3"
                />
                <div>
                    <h5 className="mb-1 fw-bold">{props.title}</h5>
                    <p className="mb-0 text-muted">{props.paragraph}</p>
                </div>
            </div>
        </div>
    )
}

export default Features