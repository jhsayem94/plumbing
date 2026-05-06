import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBath,
  faDroplet,
  faFireFlameCurved,
  faMagnifyingGlass,
  faShower,
  faSink,
  faTemperatureThreeQuarters,
  faWrench
} from "@fortawesome/free-solid-svg-icons";

const iconMap = {
  bath: faBath,
  droplet: faDroplet,
  flame: faFireFlameCurved,
  search: faMagnifyingGlass,
  shower: faShower,
  sink: faSink,
  thermometer: faTemperatureThreeQuarters,
  wrench: faWrench
};

export function ServiceIcon({ icon, className }) {
  return <FontAwesomeIcon icon={iconMap[icon] || faWrench} className={className} />;
}
