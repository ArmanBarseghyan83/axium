
import Residence from '../../assets/project-residence.png';
import Construction from '../../assets/project-construction.png';
import Remodeling from '../../assets/project-remodeling.png';
import Foundation from '../../assets/project-foundation.png';
import ADU from '../../assets/project-adu.png';
import Commercial from '../../assets/project-commercial.png';

import {
  FiHome,
  FiTool,
  FiLayers,
  FiGrid,
} from 'react-icons/fi';

import { BsBuilding } from 'react-icons/bs';

const data = [
  {
    id: 1,
    image: Residence,
    title: 'Modern Residence',
    category: 'New Construction',
    type: 'Custom Home Construction',
    icon: FiHome,
    featured: true,
  },
  {
    id: 2,
    image: Construction,
    title: 'Custom Home Build',
    category: 'New Construction',
    type: 'Structural Framing',
    icon: FiTool,
  },
  {
    id: 3,
    image: Remodeling,
    title: 'Kitchen Remodel',
    category: 'Remodels',
    type: 'Interior Renovation',
    icon: FiLayers,
  },
  {
    id: 4,
    image: Foundation,
    title: 'Foundation & Slab',
    category: 'New Construction',
    type: 'Concrete & Foundation',
    icon: FiGrid,
  },
  {
    id: 5,
    image: ADU,
    title: 'ADU Addition',
    category: 'Additions & ADUs',
    type: 'Accessory Dwelling Unit',
    icon: FiHome,
  },
  {
    id: 6,
    image: Commercial,
    title: 'Commercial Build-Out',
    category: 'Commercial',
    type: 'Tenant Improvements',
    icon: BsBuilding,
  },
];

export default data;
