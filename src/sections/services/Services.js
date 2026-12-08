import React from 'react';
import Card from '../../components/Card';
import data from './data';
import './services.css';

const Services = () => {
  return (
    <section id="services">
      <h2>Services</h2>
      <div className="container services-container" data-aos="fade">
        {data.map((item) => (
          <Card key={item.id} className="service light">
            <div className="service-icon">{item.icon}</div>
            <div className="service-details">
              <h4>{item.title}</h4>
              <div>{item.desc}</div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default Services;
