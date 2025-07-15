import '../styles.css'
function CommonProgramsCard({title,description,imageUrl}){
return(
    <div className='our-program-card'>
        <img src={imageUrl}/>
        <div className='our-progam-card-content'>
            <div className='our-program-card-content-title'>
                {title}
            </div>
            <div className='our-program-card-content-description'>
                {description}
            </div>
        </div>
    </div>
);
}
export default CommonProgramsCard;