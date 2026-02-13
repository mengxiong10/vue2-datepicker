import DatePicker from 'vue2-datepicker';
import sk from 'date-format-parse/lib/locale/sk';

const lang = {
  formatLocale: sk,
  yearFormat: 'YYYY',
  monthFormat: 'MMM',
  monthBeforeYear: true,
};

DatePicker.locale('sk', lang);

export default lang;
