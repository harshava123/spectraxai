import appleLogo from '../assets/clients/apple-1.webp';
import ibmLogo from '../assets/clients/ibm.webp';
import metalogo from '../assets/clients/meta.webp';
import amazonlogo from '../assets/clients/amazon.webp';
import nvidialogo from '../assets/clients/nvidia.webp';
import htclogo from '../assets/clients/htc.webp';
import epsonLogo from '../assets/clients/epsonlogo.webp';
import cadenceLogo from '../assets/clients/cadencelogo.webp';
import intuitLogo from '../assets/clients/intuitlogo.webp';
import infosysLogo from '../assets/clients/infosys.webp';
import accentureLogo from '../assets/clients/accenture.webp';
import tcsLogo from '../assets/clients/tcs.webp';
import capgeminiLogo from '../assets/clients/capgemini.webp';
import deloitteLogo from '../assets/clients/deloitee.webp';
import atosLogo from '../assets/clients/atos.webp';
import Wipro from '../assets/clients/wipro.webp';
import Hcl from '../assets/clients/hcl.webp';
import bankofamericaLogo from '../assets/clients/bankofamerica.webp';
import wellsfargoLogo from '../assets/clients/wellsfargo.webp';
import capitaloneLogo from '../assets/clients/capitolone.webp';
import creditoneLogo from '../assets/clients/creditone.webp';
import pncbankLogo from '../assets/clients/pncbank.webp';
import usabankLogo from '../assets/clients/usabank.webp';
import truistLogo from '../assets/clients/truist.webp';
import lplLogo from '../assets/clients/lpl.webp';
import mastercardLogo from '../assets/clients/mastercard.webp';
import freddiemacLogo from '../assets/clients/freddiemac.webp';
import seilogo from '../assets/clients/sei.webp';
import mizuhoLogo from '../assets/clients/mizuhobanklogo.webp';
import ambestLogo from '../assets/clients/ambestlogo.webp';
import capitalgroupLogo from '../assets/clients/capitalgrouplogo.webp';
import morganstanleyLogo from '../assets/clients/morganstanleylogo.webp';
import jpmorganLogo from '../assets/clients/jpmorganlogo.webp';
import libertymutualLogo from '../assets/clients/libertymutuallogo.webp';
import frontlineLogo from '../assets/clients/frontlineinsurancelogo.webp';
import humanaLogo from '../assets/clients/humana.webp';
import cvsLogo from '../assets/clients/cvs.webp';
import anscesionlogo from '../assets/clients/anscesion.webp';
import sanofiLogo from '../assets/clients/sanfoilogo.webp';
import primetherapeuticsLogo from '../assets/clients/primelogo.webp';
import healthfirstLogo from '../assets/clients/healthfirstlogo.webp';
import medimpactLogo from '../assets/clients/medimpactlogo.webp';
import walmartlogo from '../assets/clients/wallmart.webp';
import publixLogo from '../assets/clients/pubixlogo.webp';
import finishlineLogo from '../assets/clients/finishlinelogo.webp';
import meijerLogo from '../assets/clients/meijerlogo.webp';
import cswholesaleLogo from '../assets/clients/cswholesalelogo.webp';
import adpLogo from '../assets/clients/adp.webp';
import centerpointlogo from '../assets/clients/centerpoint.webp';
import umglogo from '../assets/clients/umg.webp';
import bheLogo from '../assets/clients/bhegt-slogo.webp';
import swaLogo from '../assets/clients/swalogo.webp';
import aaaLogo from '../assets/clients/aaalogo.webp';
import ionLogo from '../assets/clients/ionlogo.webp';
import ecolabLogo from '../assets/clients/ecolablogo.webp';
import lipmanLogo from '../assets/clients/lipmanlogo.webp';
import stellantisLogo from '../assets/clients/stellantislogo.webp';
import cricketLogo from '../assets/clients/cricketwirelesslogo.webp';
import upsLogo from '../assets/clients/upslogo.webp';
import coxLogo from '../assets/clients/coxlogo.webp';
import ttLogo from '../assets/clients/t-tlogo.webp';
import commonwealthLogo from '../assets/clients/commonwealthlogo.webp';
import boeingLogo from '../assets/clients/boeing.webp';

export const clientCategories = [
  { id: 'all', label: 'All' },
  { id: 'technology', label: 'Technology' },
  { id: 'consulting', label: 'Consulting' },
  { id: 'financial', label: 'Financial' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'retail', label: 'Retail' },
  { id: 'other', label: 'Others' },
];

export const clientsByCategory = {
  technology: [
    { name: 'Apple', logo: appleLogo, color: 'from-gray-100 to-gray-200' },
    { name: 'IBM', logo: ibmLogo, color: 'from-blue-50 to-blue-100' },
    { name: 'Meta', logo: metalogo, color: 'from-blue-50 to-indigo-50' },
    { name: 'Amazon', logo: amazonlogo, color: 'from-orange-50 to-yellow-50' },
    { name: 'NVIDIA', logo: nvidialogo, color: 'from-green-50 to-emerald-50' },
    { name: 'HTC', logo: htclogo, color: 'from-green-50 to-teal-50' },
    { name: 'Epson America', logo: epsonLogo, color: 'from-blue-50 to-cyan-50' },
    { name: 'Cadence Design Systems', logo: cadenceLogo, color: 'from-red-50 to-orange-50' },
    { name: 'Intuit', logo: intuitLogo, color: 'from-blue-50 to-indigo-100' },
  ],
  consulting: [
    { name: 'Infosys', logo: infosysLogo, color: 'from-blue-50 to-indigo-50' },
    { name: 'Accenture', logo: accentureLogo, color: 'from-purple-50 to-pink-50' },
    { name: 'TCS', logo: tcsLogo, color: 'from-blue-50 to-purple-50' },
    { name: 'Capgemini', logo: capgeminiLogo, color: 'from-blue-50 to-cyan-50' },
    { name: 'Deloitte', logo: deloitteLogo, color: 'from-green-50 to-emerald-50' },
    { name: 'Atos', logo: atosLogo, color: 'from-blue-50 to-sky-50' },
    { name: 'Wipro', logo: Wipro, color: 'from-orange-50 to-amber-50' },
    { name: 'HCL', logo: Hcl, color: 'from-blue-50 to-indigo-50' },
  ],
  financial: [
    { name: 'Bank of America', logo: bankofamericaLogo, color: 'from-red-50 to-rose-50' },
    { name: 'Wells Fargo', logo: wellsfargoLogo, color: 'from-yellow-50 to-amber-50' },
    { name: 'Capital One', logo: capitaloneLogo, color: 'from-red-50 to-orange-50' },
    { name: 'Credit One', logo: creditoneLogo, color: 'from-blue-50 to-cyan-50' },
    { name: 'PNC Bank', logo: pncbankLogo, color: 'from-orange-50 to-red-50' },
    { name: 'US Bank', logo: usabankLogo, color: 'from-red-50 to-pink-50' },
    { name: 'Truist', logo: truistLogo, color: 'from-purple-50 to-indigo-50' },
    { name: 'LPL Financial', logo: lplLogo, color: 'from-red-50 to-rose-50' },
    { name: 'Mastercard', logo: mastercardLogo, color: 'from-red-50 to-orange-50' },
    { name: 'Freddie Mac', logo: freddiemacLogo, color: 'from-blue-50 to-indigo-50' },
    { name: 'SEI', logo: seilogo, color: 'from-yellow-50 to-orange-50' },
    { name: 'Mizuho Bank', logo: mizuhoLogo, color: 'from-red-50 to-pink-50' },
    { name: 'AM Best', logo: ambestLogo, color: 'from-blue-50 to-sky-50' },
    { name: 'Capital Group', logo: capitalgroupLogo, color: 'from-blue-50 to-indigo-50' },
    { name: 'Morgan Stanley', logo: morganstanleyLogo, color: 'from-blue-50 to-cyan-50' },
    { name: 'JP Morgan', logo: jpmorganLogo, color: 'from-blue-50 to-sky-50' },
    { name: 'Liberty Mutual', logo: libertymutualLogo, color: 'from-yellow-50 to-amber-50' },
    { name: 'Frontline Insurance', logo: frontlineLogo, color: 'from-blue-50 to-indigo-50' },
  ],
  healthcare: [
    { name: 'Humana', logo: humanaLogo, color: 'from-green-50 to-emerald-50' },
    { name: 'CVS', logo: cvsLogo, color: 'from-red-50 to-rose-50' },
    { name: 'Ascension', logo: anscesionlogo, color: 'from-blue-50 to-sky-50' },
    { name: 'Sanofi', logo: sanofiLogo, color: 'from-purple-50 to-pink-50' },
    { name: 'Prime Therapeutics', logo: primetherapeuticsLogo, color: 'from-blue-50 to-cyan-50' },
    { name: 'HealthFirst', logo: healthfirstLogo, color: 'from-blue-50 to-indigo-50' },
    { name: 'Medimpact', logo: medimpactLogo, color: 'from-orange-50 to-red-50' },
  ],
  retail: [
    { name: 'Walmart', logo: walmartlogo, color: 'from-blue-50 to-yellow-50' },
    { name: 'Publix Supermarkets', logo: publixLogo, color: 'from-green-50 to-emerald-50' },
    { name: 'Finish Line', logo: finishlineLogo, color: 'from-orange-50 to-red-50' },
    { name: 'Meijer', logo: meijerLogo, color: 'from-red-50 to-orange-50' },
    { name: 'C&S Wholesale', logo: cswholesaleLogo, color: 'from-blue-50 to-sky-50' },
  ],
  other: [
    { name: 'ADP', logo: adpLogo, color: 'from-red-50 to-rose-50' },
    { name: 'CenterPoint', logo: centerpointlogo, color: 'from-blue-50 to-cyan-50' },
    { name: 'UMG', logo: umglogo, color: 'from-purple-50 to-pink-50' },
    { name: 'BHE GT&S', logo: bheLogo, color: 'from-blue-50 to-indigo-50' },
    { name: 'SWA', logo: swaLogo, color: 'from-red-50 to-orange-50' },
    { name: 'AAA', logo: aaaLogo, color: 'from-blue-50 to-sky-50' },
    { name: 'ION', logo: ionLogo, color: 'from-purple-50 to-indigo-50' },
    { name: 'Eco Lab', logo: ecolabLogo, color: 'from-blue-50 to-cyan-50' },
    { name: 'Lipman Family Farms', logo: lipmanLogo, color: 'from-green-50 to-emerald-50' },
    { name: 'Stellantis', logo: stellantisLogo, color: 'from-gray-50 to-slate-50' },
    { name: 'Cricket Wireless', logo: cricketLogo, color: 'from-green-50 to-teal-50' },
    { name: 'UPS', logo: upsLogo, color: 'from-yellow-50 to-amber-50' },
    { name: 'Cox', logo: coxLogo, color: 'from-blue-50 to-indigo-50' },
    { name: 'T&T', logo: ttLogo, color: 'from-red-50 to-orange-50' },
    { name: 'Commonwealth Charter Academy', logo: commonwealthLogo, color: 'from-blue-50 to-sky-50' },
    { name: 'Boeing', logo: boeingLogo, color: 'from-blue-50 to-cyan-50' },
  ],
};

export const allClients = Object.values(clientsByCategory).flat();
