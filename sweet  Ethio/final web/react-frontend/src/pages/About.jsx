import { useScrollAnimation } from '../hooks/useScrollAnimation'

function About() {
  useScrollAnimation()

  const team = [
    {
      name: 'Yadeni Getu',
      role: 'Founder & Head Pastry Chef',
      description: 'With over 15 years of baking experience, Yadeni creates all our signature recipes.'
    },
    {
      name: 'Sosina Zemeichael',
      role: 'Coffee Specialist',
      description: 'Mikias ensures our Ethiopian coffee is brewed to perfection using traditional methods.'
    },
    {
      name: 'Yordanos Tesfaye',
      role: 'Decorations Artist',
      description: 'Yordanos turns our cakes into works of art with her incredible decorating skills.'
    }
  ]

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1 className="slide-up">Our Story</h1>
          <p className="slide-up delay-1">Blending traditional Ethiopian flavors with modern pastry art since 2015.</p>
        </div>
      </section>

      <section className="page-content">
        <div className="container">
          <div className="about-content fade-in">
            <div className="about-image">
              <img src="/C7.jpg" alt="Sweet Ethiopia bakery" />
            </div>
            <div className="about-text">
              <h2>Our Journey</h2>
              <p>Sweet Ethiopia was founded in 2015 by Yadeni Getu, a passionate baker who wanted to share the rich flavors of her Ethiopian heritage with the world. What started as a small home bakery has grown into a beloved pastry shop known for its unique fusion of traditional Ethiopian spices, honey, and coffee.</p>
              <p>Yadeni grew up watching her grandmother bake traditional Ethiopian breads and pastries, learning the importance of quality ingredients and time-honored techniques. After studying pastry, she come to Addis Ababa with a dream: to create a bakery that honors Ethiopian culinary traditions while embracing modern pastry innovation.</p>
            </div>
          </div>
          
          <div className="about-content reverse fade-in delay-1">
            <div className="about-image">
              <img src="/C6.jpg" alt="Our ingredients" />
            </div>
            <div className="about-text">
              <h2>Our Philosophy</h2>
              <p>At Sweet Ethiopia, we believe that every culture has something delicious to offer, and we're proud to share the sweetness of Ethiopia with our customers. Our philosophy is simple: use the finest ingredients, respect traditional recipes, and add a touch of creativity.</p>
              <p>All our products are made from scratch daily. We source our honey from local Ethiopian beekeepers, our coffee from Ethiopian highlands, and our spices directly from local markets to ensure authenticity and support local producers.</p>
              <p>Whether you're celebrating a special occasion or simply treating yourself, Sweet Ethiopia offers a unique pastry experience that delights the senses and honors tradition.</p>
            </div>
          </div>
          
          <div className="team-section fade-in delay-2">
            <h2>Meet Our Team</h2>
            <div className="team-container">
              {team.map((member, index) => (
                <div key={index} className="team-member">
                  <div className="team-member-img">
                    <i className="fas fa-user-circle"></i>
                  </div>
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p>{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About

