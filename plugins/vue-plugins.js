import Vue from 'vue'
//--------------
import VueBootstrap from 'bootstrap-vue';

Vue.use(VueBootstrap);
//--------------
/*import VueCustomScrollbar from 'vue-custom-scrollbar';

Vue.component('vue-custom-scrollbar', VueCustomScrollbar);
//--------------*/
import {ValidationProvider, ValidationObserver, Validator} from 'vee-validate';
import PhoneNumber from 'awesome-phonenumber'

Vue.component('ValidationProvider', ValidationProvider);
Vue.component('ValidationObserver', ValidationObserver);

const phoneNumber = {
  getMessage: field => `${field} is not a valid phone number`,
  validate (value) {
    return new Promise(resolve => {
      value = value.indexOf('+7') >= 0 ? value : '+7' + value;
      let phone = new PhoneNumber(value);
      resolve({ valid: phone.isValid() })
    })
  }
}
Validator.extend('phone', phoneNumber)
//--------------
import VueInsProgressBar from 'vue-ins-progress-bar';

Vue.use(VueInsProgressBar);
//--------------
import VueMaskedInput from 'vue-maskedinput';

Vue.component('masked-input', VueMaskedInput);

/*import VueTheMask from 'vue-the-mask';
Vue.use(VueTheMask);*/
import InputFacade from 'vue-input-facade';
Vue.use(InputFacade);
//--------------
/*import VueDatepicker from "vuejs-datepicker";
Vue.component('datepicker', VueDatepicker);*/
import DatePicker from 'v-calendar/lib/components/date-picker.umd';
Vue.component('v-date-picker', DatePicker)
//--------------
import VueSweetalert2 from 'vue-sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
Vue.use(VueSweetalert2);
//--------------
import VueClipboard from 'vue-clipboard2';
VueClipboard.config.autoSetContainer = true;
Vue.use(VueClipboard);
//--------------
import VueNotification from 'vue-notification';
Vue.use(VueNotification);
//--------------
import VueSelect from 'vue-select';
Vue.component('v-select', VueSelect);
import 'vue-select/dist/vue-select.css';
//--------------
import VueTree from '@ssthouse/vue-tree-chart';
Vue.component('vue-tree', VueTree);
//--------------
import VueGoodTable from 'vue-good-table';
Vue.use(VueGoodTable);
//--------------
import VuePanel from './panel/';
Vue.use(VuePanel)
//--------------
import VueSlider from 'vue-slider-component';
import 'vue-slider-component/theme/antd.css';
Vue.component('vue-slider', VueSlider);
//--------------
import VueNumericInput from 'vue-numeric-input';
Vue.use(VueNumericInput);
//--------------
import VueGallery from 'vue-gallery'
Vue.component('VGallery', VueGallery);
import VueCarousel from 'vue-carousel';
Vue.use(VueCarousel);
//--------------
const VueUploadComponent = require('vue-upload-component')
Vue.component('file-upload', VueUploadComponent)
//--------------
let keypressHandler, inputHandler;
Vue.directive("filter", {
  inputHandler: function () {

  },
  bind: function(el, binding, vnode) {
    console.log(vnode)
    let contextData = vnode.data.directives.find(function(o) {
      return o.name === 'model';
    }).expression;
    if (contextData.indexOf('.') >= 0) {
      contextData = contextData.split('.');
    }
    keypressHandler =  function(e) {
      var ch = String.fromCharCode(e.which);
      var re = new RegExp(binding.value);
      if (!ch.match(re)) {
        e.preventDefault();
      }
    };
    inputHandler = function (e) {
      e.target.value = e.target.value.replace(/@/g, '');
      if (Array.isArray(contextData)) {
        if (contextData.length === 2) {
          vnode.context[contextData[0]][contextData[1]] = e.target.value;
        }
        if (contextData.length === 3) {
          vnode.context[contextData[0]][contextData[1]][contextData[2]] = e.target.value;
        }
      } else {
        vnode.context[contextData] = e.target.value;
      }
    }
    el.addEventListener("keypress", keypressHandler);
    el.addEventListener("input", inputHandler);
  },
  unbind: function(el) {
    el.removeEventListener("keypress", inputHandler);
    el.removeEventListener("input", keypressHandler);
  },
})
