import React from 'react';
import '../styles.css';

const ViewProfile = () => {
  // All images from the images folder with descriptions
  const profileImages = [
    { src: '/images/erican.png', description: 'Eric - A dedicated software development student with passion for coding' },
    { src: '/images/paul.jpg', description: 'Paul - A motivated student with strong analytical skills' },
    { src: '/images/image.png', description: 'Frank - A creative thinker with strong problem-solving skills' },
    { src: '/images/love.jpg', description: 'Love - An exceptional student with outstanding academic performance' },
    { src: '/images/mb.png', description: 'Mebra - A detail-oriented student with exceptional programming skills' },
    { src: '/images/epa.jpg', description: 'Epaphrodite - A hardworking student who always strives to improve' },
    { src: '/images/orn.jpg', description: 'Ornella - A creative and artistic student passionate about web design' },
    { src: '/images/gbm.jpg', description: 'Gabriel - Passionate about database management and backend development' },
    { src: '/images/eric.jpg', description: 'Eric - Young and enthusiastic learner' },
    { src: '/images/frank.jpg', description: 'Frank - Creative and innovative thinker' },
    { src: '/images/group.jpg', description: 'Our study group working together on projects' },
    { src: '/images/group2.png', description: 'Team collaboration and friendship moments' },
    { src: '/images/logo.jpg', description: 'Our school logo representing excellence and integrity' },
    { src: '/images/g_logo.png', description: 'Group logo symbolizing unity and teamwork' },
    { src: '/images/cutie.png', description: 'Friendly and approachable team member' },
    { src: '/images/sesa.png', description: 'Dedicated student with great potential' },
    { src: '/images/okas.png', description: 'Achievement and success celebration' },
    { src: '/images/okay_cut.png', description: 'Memorable moments with friends' },
    { src: '/images/erican.png', description: 'Professional portrait for academic profile' },
    { src: '/images/eric (1).png', description: 'Eric in a formal setting' },
    { src: '/images/eric (2).png', description: 'Eric showcasing technical skills' },
    { src: '/images/MUGISHA.jpg', description: 'Mugisha - Proud member of our learning community' },
    { src: '/images/mebra.jpg', description: 'Mebra - Focused and determined student' },
    { src: '/images/padri directly.jpg', description: 'School Principle' },
    { src: '/images/ok.jpg', description: 'Approval and achievement moment' },
    { src: '/images/664188060_1595745664843449_8868276282764016930_n.jpg', description: 'Presentation moment' },
    { src: '/images/664222664_1612396216678744_4399110495690555641_n.jpg', description: 'Hands-on learning experience' },
    { src: '/images/664228730_3955261851442759_2041936029935180829_n.jpg', description: 'Workshop participation' },
    { src: '/images/664357961_923062590493217_6399282109514516005_n.jpg', description: 'Group discussion session' },
    { src: '/images/664383471_26355156270793385_4033958658730796634_n.jpg', description: 'Practical lab work' },
    { src: '/images/664419520_2873511996320044_3498067311493815984_n.jpg', description: 'Field trip memory' },
    { src: '/images/664478273_26437238125940269_3403951938616045947_n.jpg', description: 'Sports day participation' },
    { src: '/images/664546008_26601190529512348_6418204331405349015_n.jpg', description: 'Cultural event' },
    { src: '/images/664546496_842603248863033_9087721114401748896_n.jpg', description: 'Award ceremony' },
    { src: '/images/664722393_4234252813501261_2336188156543278739_n.jpg', description: 'Graduation preparation' },
    { src: '/images/664763800_835210829608310_2061896849454222414_n.jpg', description: 'Study group photo' },
    { src: '/images/664782560_945750421578769_5768616613984671231_n.jpg', description: 'Library research session' },
    { src: '/images/664946570_1620992672512357_317400809723189231_n.jpg', description: 'Computer lab practice' },
    { src: '/images/664946570_943686338381901_358920962960248714_n.jpg', description: 'Coding challenge' },
    { src: '/images/664964650_1276921164545018_8441339592181370624_n.jpg', description: 'Project presentation' },
    { src: '/images/666005155_766597666516871_3232323497718586685_n.jpg', description: 'Team meeting' },
    { src: '/images/666496620_958564707043932_339187420117431571_n.jpg', description: 'Mentorship session' },
    { src: '/images/666625744_889845724079714_6004231441116535657_n.jpg', description: 'Career guidance' },
    { src: '/images/666932529_26310321948631092_5268047096012031549_n.jpg', description: 'Community service' },
    { src: '/images/667820035_880172101732347_1220090423361121164_n.jpg', description: 'Leadership activity' },
    { src: '/images/668138790_1047039685165267_3773763174742815125_n.jpg', description: 'Academic competition' },
    { src: '/images/668211710_843281778803696_8925393799179032158_n.jpg', description: 'Research presentation' },
    { src: '/images/668745480_1650714802616271_7777772033337802695_n.jpg', description: 'Study tour' },
    { src: '/images/668898864_26471659925830379_9172163847635521950_n.jpg', description: 'Alumni interaction' },
    { src: '/images/669468615_1453643949561495_5834054145950748879_n.jpg', description: 'Skill development workshop' },
    { src: '/images/669647046_26415604171441326_3820818515370941969_n.jpg', description: 'Group project completion' },
    { src: '/images/670043013_2454076595030560_9205429207866052486_n.jpg', description: 'Certificate award' },
    { src: '/images/670493767_2021136201947578_7716717804606334688_n.jpg', description: 'Excellence recognition' },
    { src: '/images/670683360_1588480679944329_5345792383762777735_n.jpg', description: 'Achievement celebration' },
    { src: '/images/671585523_2051308709138579_5326639932774343667_n.jpg', description: 'Milestone achievement' },
    { src: '/images/672797212_970650392125709_5840220452161140306_n.png', description: 'Creative project' },
    { src: '/images/ChatGPT Image Apr 18, 2026, 11_25_46 PM.png', description: 'AI-generated concept' },
    { src: '/images/ChatGPT Image Apr 25, 2026, 12_53_59 AM.png', description: 'Digital creation' },
    { src: '/images/ChatGPT Image Apr 28, 2026, 05_10_55 AM.png', description: 'Innovative design' },
    { src: '/images/DSC_0637.JPG', description: 'Professional photography' },
    { src: '/images/DSC_0638.JPG', description: 'High-quality capture' },
    { src: '/images/DSC_0697.JPG', description: 'Artistic composition' },
    { src: '/images/DSC_0700.JPG', description: 'Creative shot' },
    { src: '/images/DSC_0702.JPG', description: 'Memorable photograph' },
    { src: '/images/End_Stage.png', description: 'Project completion milestone' },
    { src: '/images/IMG_0810.jpg', description: 'Mobile capture' },
    { src: '/images/IMG_0811.jpg', description: 'Quick photo' },
    { src: '/images/IMG_0871.jpg', description: 'Candid shot' },
    { src: '/images/IMG_0872.jpg', description: 'Spontaneous moment' },
    { src: '/images/Kwibuka 32_ Remembering Rwanda\'s Strength.png', description: 'Commemorative tribute' },
    { src: '/images/db3h6lfnwokyc4ejxhav.jpg', description: 'Unique identifier image' },
  ];

  return (
    <div className="view-profile-container">
      <div className="profile-header">
        <h1>👥 View Our Profile</h1>
        <p>Explore our collection of memories and achievements</p>
      </div>
      
      <div className="profile-gallery">
        {profileImages.map((image, index) => (
          <div key={index} className="profile-card">
            <div className="profile-image-wrapper">
              <img 
                src={image.src} 
                alt={image.description}
                className="profile-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
                  e.target.alt = 'Image not available';
                }}
              />
            </div>
            <div className="profile-description">
              <p>{image.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewProfile;
