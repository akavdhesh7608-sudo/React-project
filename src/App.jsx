import React from 'react'
import Card from './components/Card'


const App = () => {

  const jobOpenings = [
    {
      brandLogo: "https://cdn.vectorstock.com/i/500p/60/05/meta-symbol-vector-41876005.jpg",
      nameOfCompany: "Meta",
      datePosted: "5 days ago",
      post: "Frontend Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 40,
      location: "Mumbai, India"
    },
    {
      brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
      nameOfCompany: "Amazon",
      datePosted: "10 days ago",
      post: "Backend Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 55,
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://substackcdn.com/image/fetch/f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
      nameOfCompany: "Apple",
      datePosted: "2 weeks ago",
      post: "iOS Developer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 50,
      location: "Hyderabad, India"
    },
    {
      brandLogo: "https://vignette2.wikia.nocookie.net/logopedia/images/b/b2/NetflixIcon2016.jpg/revision/latest/scale-to-width-down/2000?cb=20160620223003",
      nameOfCompany: "Netflix",
      datePosted: "4 days ago",
      post: "Data Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 60,
      location: "Remote"
    },
    {
      brandLogo: "https://static.vecteezy.com/system/resources/previews/011/598/471/original/google-logo-icon-illustration-free-vector.jpg",
      nameOfCompany: "Google",
      datePosted: "1 week ago",
      post: "Machine Learning Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 65,
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://th.bing.com/th/id/R.ceaf8384322af790486cff176a0a2f24?rik=miqL9LHAiG2FBQ&riu=http%3a%2f%2fwww.freepngimg.com%2fdownload%2fmicrosoft%2f28350-5-microsoft-logo-photos.png&ehk=gLNeUUMG1tz9FSTh4v1gEOdCeSICRm2gC8CoPEk9eU0%3d&risl=&pid=ImgRaw&r=0",
      nameOfCompany: "Microsoft",
      datePosted: "3 weeks ago",
      post: "Cloud Support Engineer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 42,
      location: "Noida, India"
    },
    {
      brandLogo: "https://cdn.vectorstock.com/i/500p/60/05/meta-symbol-vector-41876005.jpg",
      nameOfCompany: "Meta",
      datePosted: "6 weeks ago",
      post: "React Native Developer",
      tag1: "Contract",
      tag2: "Mid Level",
      pay: 48,
      location: "Remote"
    },
    {

      brandLogo: "https://i.pinimg.com/originals/01/ca/da/01cada77a0a7d326d85b7969fe26a728.jpg",
      nameOfCompany: "Amazon",
      datePosted: "8 days ago",
      post: "DevOps Engineer",
      tag1: "Full Time",
      tag2: "Senior Level",
      pay: 58,
      location: "Chennai, India"
    },
    {
      brandLogo:"https://decaldesignshop.com/wp-content/uploads/2015/05/logo_apple.jpg",
        nameOfCompany: "Apple",
      datePosted: "1 month ago",
      post: "Hardware Validation Engineer",
      tag1: "Full Time",
      tag2: "Mid Level",
      pay: 52,
      location: "Bangalore, India"
    },
    {
      brandLogo: "https://freelogopng.com/images/all_img/1657952641google-logo-png-image.png",
      nameOfCompany: "Google",
      datePosted: "10 weeks ago",
      post: "Full Stack Developer",
      tag1: "Full Time",
      tag2: "Junior Level",
      pay: 45,
      location: "Pune, India"
    }
  ];

  return (
    <div className='parent'>
      {jobOpenings.map(function (elem, idx) {
        console.log(idx);

        return <div key={idx}>
          <Card nameOf={elem.nameOfCompany} post={elem.post} tag1={elem.tag1} brandLogo={elem.brandLogo} datePosted={elem.datePosted} pay={elem.pay} tag2={elem.tag2} />
        </div>
      })}
    </div>
  )
}

export default App
