import React from 'react';
import styled from 'styled-components';
import {Tooltip} from "react-tooltip";

const IconWrapper = styled.i`
  position: absolute;
  top: 20px;
  right: 20px;
  border: none;
  background: none;
  cursor: pointer;
  color: ${(props) => (props.darkMode ? '#fff' : 'blue')};
  font-size: x-large;
`;

const PaypalDonation = ({ darkMode }) => {

    // Handle the form submission when the PayPal icon is clicked
    const handleDonateClick = (event) => {
        event.preventDefault(); // Prevent the default behavior (just in case)
        document.getElementById("paypal-form").submit(); // Submit the form
    };

    return (
        <div id="donation-up" className="donate">
            <form
                id="paypal-form"
                action="https://www.paypal.com/cgi-bin/webscr"
                method="post"
                target="_blank"
            >
                <input type="hidden" name="cmd" value="_donations" />
                <input type="hidden" name="business" value="kareem.ashraf.91@gmail.com" />
                <input type="hidden" name="lc" value="US" />
                <input type="hidden" name="item_name" value="'your contribution is always appreciated' -Kareem Essawy" />
                <input type="hidden" name="no_note" value="0" />
                <input type="hidden" name="currency_code" value="EUR" />
                <input type="hidden" name="bn" value="PP-DonationsBF:btn_donate_SM.gif:NonHostedGuest" />

                {/* PayPal Icon (with click handler) */}
                <IconWrapper darkMode={darkMode} onClick={handleDonateClick}
                    data-tooltip-id="instant-tooltip"
                    data-tooltip-content="Buy us Coffee ☕️"
                >
                    <i className="bi bi-paypal"></i> {/* PayPal icon */}
                </IconWrapper>
                <img
                    alt=""
                    border="0"
                    src="https://www.paypalobjects.com/en_US/i/scr/pixel.gif"
                    width="1"
                    height="1"
                />
            </form>
            <Tooltip id="instant-tooltip" delayShow={0} delayHide={0}/>
        </div>
    );
};

export default PaypalDonation;
