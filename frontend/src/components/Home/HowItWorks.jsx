import React from "react";
import { FaUserPlus } from "react-icons/fa";
import { MdFindInPage } from "react-icons/md";
import { IoMdSend } from "react-icons/io";

const HowItWorks = () => {
  return (
    <>
      <div className="howitworks">
        <div className="container">
          <h3>How Career Connect Works !</h3>
          <div className="banner">
            <div className="card">
              <FaUserPlus />
              <p>Create Account</p>
              <p>
                <strong>Job Seekers:</strong> Sign up to create your profile and showcase your skills.
                <br />
                <strong>Employers:</strong> Register to post job openings and find talent.
              </p>
            </div>
            <div className="card">
              <MdFindInPage />
              <p>Find a Job/Post a Job</p>
              <p>
                <strong>Job Seekers:</strong> Explore job listings and apply for positions that match your skills.
                <br />
                <strong>Employers:</strong> Post job openings and search for qualified candidates.
              </p>
            </div>
            <div className="card">
              <IoMdSend />
              <p>Apply For Job/Recruit Suitable Candidates</p>
              <p>
                <strong>Job Seekers:</strong> Submit your application and resume for the desired job.
                <br />
                <strong>Employers:</strong> Review applications and select suitable candidates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HowItWorks;
