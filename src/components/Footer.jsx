import React from 'react'
import Container from './Container'

// import FontAwesome
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXTwitter, faLinkedinIn, faFacebookF } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'

const Footer = () => {
  return (
    <footer className="bg-black">
      <Container>
        <section className="grid grid-cols-12 gap-3 py-20 text-white space-y-4 justify-center">
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <h3 className="font-bold text-xl mb-4">CS — Ticket System</h3>
            <p className="text-[#a1a1aa] max-w-[350px] text-justify">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            </p>
          </div>

          <div className="col-span-12 md:col-span-3 lg:col-span-2">
            <h3 className="font-bold textarea-xl mb-4">Company</h3>
            <ul className="space-y-4">
              <li><a className="text-[#a1a1aa]" href="#">About Us</a></li>
              <li><a className="text-[#a1a1aa]" href="#">Our Mission</a></li>
              <li><a className="text-[#a1a1aa]" href="#">Contact Sales</a></li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-3 lg:col-span-2">
            <h3 className="font-bold text-xl mb-4">Services</h3>
            <ul className="space-y-4">
              <li><a className="text-[#a1a1aa]" href="#">Products & Services</a></li>
              <li><a className="text-[#a1a1aa]" href="#">Customer Stories</a></li>
              <li><a className="text-[#a1a1aa]" href="#">Download Apps</a></li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-2">
            <h3 className="font-bold text-xl mb-4">Information</h3>
            <ul className="space-y-4">
              <li><a className="text-[#a1a1aa]" href="#">Privacy Policy</a></li>
              <li><a className="text-[#a1a1aa]" href="#">Terms & Conditions</a></li>
              <li><a className="text-[#a1a1aa]" href="#">Join Us</a></li>
            </ul>
          </div>

          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <h3 className="font-bold text-xl mb-4">Social Links</h3>
            <ul className="space-y-4">
              <li>
                <a className="text-[#a1a1aa]" href="#">
                  <span className="bg-gray-300 text-black p-1 rounded-full">
                    <FontAwesomeIcon icon={faXTwitter} />
                  </span>{' '}
                  @CS — Ticket System
                </a>
              </li>
              <li>
                <a className="text-[#a1a1aa]" href="#">
                  <span className="bg-gray-300  text-black p-1 rounded-full">
                    <FontAwesomeIcon icon={faLinkedinIn} />
                  </span>{' '}
                  @CS — Ticket System
                </a>
              </li>
              <li>
                <a className="text-[#a1a1aa]" href="#">
                  <span className="bg-gray-300 text-black p-1 rounded-full">
                    <FontAwesomeIcon icon={faFacebookF} />
                  </span>{' '}
                  @CS — Ticket System
                </a>
              </li>
              <li>
                <a className="text-[#a1a1aa]" href="mailto:support@cst.com">
                  <span className="bg-gray-300 text-black p-1 rounded-full">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </span>{' '}
                  support@cst.com
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section>
          <div className="copyright border-t border-[#FAFAFA50] py-8">
            <p className="text-center text-[#a1a1aa]">
              © 2025 <a href="#">CS — Ticket System</a>. All rights reserved.
            </p>
          </div>
        </section>
      </Container>
    </footer>
  )
}

export default Footer
