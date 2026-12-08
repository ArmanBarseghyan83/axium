import {
    FaHome,
    FaTools,
    FaWarehouse,
    FaBuilding
} from 'react-icons/fa';

import Construction from '../../assets/service-construction.png';
import Remodeling from '../../assets/service-remodeling.png';
import ADU from '../../assets/service-adu.png';
import Commercial from '../../assets/service-commercial.png';

const data = [
    {
        id: 1,
        image: Construction,
        icon: <FaHome />,
        title: 'New Construction',
        desc: 'Ground-up residential and commercial building projects managed from planning through completion.'
    },
    {
        id: 2,
        image: Remodeling,
        icon: <FaTools />,
        title: 'Home Additions & Remodels',
        desc: 'Room additions, major renovations, kitchen remodels, bathroom upgrades, and interior improvements.'
    },
    {
        id: 3,
        image: ADU,
        icon: <FaWarehouse />,
        title: 'ADU & JADU Construction',
        desc: 'Planning, permitting, and construction of accessory dwelling units (ADUs) and junior accessory dwelling units (JADUs).'
    },
    {
        id: 4,
        image: Commercial,
        icon: <FaBuilding />,
        title: 'Commercial Tenant Improvements',
        desc: 'Functional, code-compliant build-outs and improvements for office, retail, and other commercial spaces.'
    }
];

export default data;