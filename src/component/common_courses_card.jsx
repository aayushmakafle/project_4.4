
import '../styles.css'
function CommonCourses({ imageUrl, title, description, year, semester }) {
    return (
        <div className='our-courses-card'>
            <img src={imageUrl} />
            <div className='courses-card-mini'>
                {title}
                <div className='our-courses-description'>
                    {description}
                </div>
                <div className='common-year'>
                    <div className='common-semester'>
                        Year:{year}
                        </div>
                        <div className='common-semester'>
                        Semester:{semester}
                    </div>
                </div>
            </div>
        </div>
    );
}
export default CommonCourses;