import React, {useEffect, useState} from 'react';
import DataTable from 'react-data-table-component';
import styled from 'styled-components';
import {Tooltip} from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import Donate from './components/donate';
import PaypalDonation from './components/PaypalDonation';
import ProgressBar from 'react-bootstrap/ProgressBar';
import 'bootstrap/dist/css/bootstrap.min.css';
import BouncingDotsLoader from "./components/BouncingDotsLoader";

const TableContainer = styled.div`
  //padding: 5px;
  background: ${(props) => (props.darkMode ? '#2C2C2C' : '#e8ecef')};
  transition: background-color 0.3s ease, color 0.3s ease;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  color: ${(props) => (props.darkMode ? '#fff' : '#000')};
  position: relative;
  width: 100%;
  overflow-x: hidden; /* Prevent horizontal scrolling */
  min-width: 0; /* Ensure wrapper can shrink to 0 width */
`;

const customStyles = {
    headCells: {
        style: {
            fontWeight: 'bold', // Apply bold font to header cells
        },
    },

    table: {
        style: {
            width: '100%',           // Ensure the table uses full width of the container
            tableLayout: 'fixed',    // Prevent horizontal scrolling by fixing column layout
            minWidth: '0',           // Allow the table to shrink to a smaller size
        },
    },
    cells: {
        style: {
            padding: '8px',
            overflow: 'hidden',      // Prevent overflow of content
            textOverflow: 'ellipsis', // Show ellipsis for overflowing text
            minWidth: '0',
        },
    },
};

const Title = styled.h1`
  font-size: 16px; // Adjust for size
  font-weight: 700; // Bold for main title
  color: ${(props) => (props.darkMode ? '#AAB7C4' : '#333')}; // Soft gray for dark mode
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 20px 0;
`;

const TitleIcon = styled.i`
  font-size: 1.2em;
  margin-right: 8px;
  color: ${(props) => (props.darkMode ? '#6C9CD2' : '#0073e6')}; // Accent color for icon
`;

const Footer = styled.div`
  color: ${(props) => (props.darkMode ? '#fff' : '#000')};
  text-align: center;
  margin-top: 20px;
  margin-bottom: 20px;
  font-size: 14px;
`;


const DarkModeButton = styled.button`
  position: absolute;
  top: 20px;
  left: 20px;
  background-color: ${(props) => (props.darkMode ? '#444' : '#ddd')};
  color: ${(props) => (props.darkMode ? '#fff' : '#000')};
  border: none;
  border-radius: 4px;
  padding: 10px;
  cursor: pointer;
  font-size: 16px;
  z-index: 1000;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${(props) => (props.darkMode ? '#555' : '#ccc')};
  }
`;

const columns = [
    {
        name: '#',
        selector: (row) => row.market_cap_rank,
        sortable: true,
        width: '70px',
    },
    {
        name: 'Coin',
        selector: (row) => (<>

                <div style={{display: 'flex', alignItems: 'center'}}>
                    <a href={'https://coinmarketcap.com/currencies/' + row.name} target="_blank"
                       style={{textDecoration: "none"}}>
                        <img src={row.image} alt={row.name} width="24" height="24" style={{marginRight: 8}}/> </a>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <span>{row.symbol}</span>
                        <span style={{fontSize: '0.8em', color: '#7e7d7d'}}>{row.name}</span>
                    </div>
                </div>

                <a
                    href="https://www.kucoin.com/r/af/rMGWQSA"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                        backgroundColor: '#28a745',
                        color: 'white',
                        padding: '1px 2px',
                        borderRadius: '6px',
                        fontSize: '0.65em',
                        textDecoration: 'none',
                    }}
                >
                    Trade
                </a>
            </>
        ),
        sortable: true,
    },
    {
        name: 'Price',
        selector: (row) => {

            const price = row.current_price != null
                ? row.current_price.toFixed(3).toLocaleString('en-US', {
                    minimumFractionDigits: 3,
                    maximumFractionDigits: 3,
                })
                : "N/A";
            const getVariant = (progress) => {
                if (progress >= 80) return 'success';
                if (progress >= 50) return 'info';
                // if (progress >= 50) return 'warning';
                return 'danger';
            };

            const progress = row.ath_change_percentage != null
                ? (100 + row.ath_change_percentage).toFixed(1)
                : 0;

            return (
                <>
                    <div style={{display: 'flex', flexDirection: 'column'}}>
                        <span>$ {price}</span>
                        <ProgressBar
                            striped
                            animated
                            variant={getVariant(progress)}
                            now={progress}
                            label={<span style={{ fontSize: '0.5em' }}>{progress}%</span>}
                            style={{ height: '7px' }}
                            data-tooltip-id="tooltip-ath"
                            data-tooltip-content={`${progress}% of ATH ( $${row.ath} )`}
                            data-tooltip-place="top-start"
                        />
                    </div>
                </>)
        },
        sortable: true,
    },
    {
        name: '1h',
        selector: (row) => {
            const color = row.price_change_percentage_1h_in_currency < 0 ? "red" : "green";
            const icon = row.price_change_percentage_1h_in_currency < 0 ? "bi bi-caret-down-fill" : "bi bi-caret-up-fill";
            const priceChange1h = row.price_change_percentage_1h_in_currency != null
                ? Math.abs(row.price_change_percentage_1h_in_currency).toFixed(2)
                : "0.00";

            return (
                <>
                    <i className={icon} style={{color: color}}></i>
                    <span style={{color: color}}>
                    {priceChange1h}%
                </span>
                </>
            );
        },
        sortable: true,
    },
    {
        name: '24h',
        selector: (row) => {
            const color = row.price_change_percentage_1h_in_currency < 0 ? "red" : "green";
            const icon = row.price_change_percentage_1h_in_currency < 0 ? "bi bi-caret-down-fill" : "bi bi-caret-up-fill";
            const priceChange24h = row.price_change_percentage_24h != null
                ? Math.abs(row.price_change_percentage_24h).toFixed(2)
                : "0.00";
            return (
                <>
                    <i className={icon} style={{color: color}}></i>
                    <span style={{color: color}}>
                    {priceChange24h}%
                </span>
                </>
            );
        },
        sortable: true,
    },
    // {
    //     name: (
    //         <div style={{position: 'relative'}}>
    //             <span data-tooltip-id="tooltip-ath" data-tooltip-content="All Time High ratio"
    //                   data-tooltip-place="top-start">
    //                 ATH
    //             </span>
    //             <Tooltip id="tooltip-ath" delayShow={0} delayHide={0}/>
    //         </div>
    //     ),
    //     selector: (row) => (
    //         <span style={{color: row.ath_change_percentage < 0 ? 'red' : 'green'}}>
    //             {row.ath_change_percentage.toFixed(2)}%
    //         </span>
    //     ),
    //     sortable: true,
    // },
    // {
    //     name: 'Market Cap',
    //     selector: (row) => `$ ${row.market_cap.toLocaleString()}`,
    //     sortable: true,
    // },
    {
        name: (
            <><Tooltip id="tooltip-7dTrend" delayShow={0} delayHide={0}/>
                <div style={{position: 'relative'}}>
                    {/* Column Name with Tooltip */}
                    <span data-tooltip-id="tooltip-7dTrend" data-tooltip-content="7 days price trend"
                          data-tooltip-place="top" style={{zIndex: 2}}>
                    7d Trend
                </span>
                </div>
            </>
        ),
        selector: (row) => {
            const coinId = row.image.split('/')[5];
            const graph = "https://www.coingecko.com/coins/" + coinId + "/sparkline.svg";
            return (
                <img loading="lazy" alt={row.name} src={graph} style={{margin: 1}}/>
            );
        },
    },
];

const CoinTable = () => {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);

    // check the System Theme. Retrieve stored darkMode preference, defaulting to system's theme
    const systemDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const [darkMode, setDarkMode] = useState(systemDarkMode);

    useEffect(() => {
        const themeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        // Update darkMode state when system theme changes
        const handleThemeChange = (e) => setDarkMode(e.matches);
        themeMediaQuery.addEventListener('change', handleThemeChange);

        // Cleanup listener on component unmount
        return () => themeMediaQuery.removeEventListener('change', handleThemeChange);
    }, []);

    useEffect(() => {
        const fetchCoins = async () => {
            try {
                const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=USD&order=market_cap_desc&per_page=100&page=1&price_change_percentage=1h,7d&sparkline=false');
                const data = await response.json();
                setCoins(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchCoins();
    }, []);

    return (
        <div>
            {/* Dark Mode Button */}
            <DarkModeButton darkMode={darkMode} onClick={() => setDarkMode((prevMode) => !prevMode)}
                            data-tooltip-id="tooltip-mode"
                            data-tooltip-content={`${darkMode ? 'Light Mode ☀️' : 'Dark Mode 🌙'}`}
                            data-tooltip-place="right">
                <i className={`bi ${darkMode ? 'bi-brightness-high' : 'bi-moon'}`}/>
                <Tooltip id="tooltip-mode" delayShow={0} delayHide={0}/>
            </DarkModeButton>


            <TableContainer darkMode={darkMode}
                  className={`table-container ${loading ? 'loadingTable' : ''}`}
            >
                {/*<h3 style={{ textAlign: 'center', marginBottom: '20px' }}>Crypto Tracker</h3>*/}
                <Title darkMode={darkMode}>
                    <TitleIcon className="bi bi-graph-up"/> {/* Add an icon */}
                    Crypto Tracker
                </Title>

                {/*Add Paypal Donation Icon */}
                <PaypalDonation darkMode={darkMode}/>

                <DataTable
                    columns={columns}
                    data={coins}
                    progressPending={loading}
                    paginationPerPage={100}
                    highlightOnHover
                    defaultSortField="market_cap_rank"
                    customStyles={customStyles}
                    theme={darkMode ? 'dark' : 'light'}
                    // fixedHeader
                    // fixedHeaderScrollHeight="85vh"
                    progressComponent={

                        <div style={{ padding: "20px" }}>
                            <BouncingDotsLoader color={darkMode ? "#fff" : "#333"} size={12} />
                        </div>
                    }
                />
                <Tooltip id="tooltip-ath" delayShow={0} delayHide={0}/>
                <Footer darkMode={darkMode}>
                    Made with ❤️ and Coffee ☕ from Amsterdam 🇳🇱

                    {/* Add Donate Button */}
                    <Donate/>
                </Footer>

            </TableContainer>


        </div>
    );
};

export default CoinTable;
