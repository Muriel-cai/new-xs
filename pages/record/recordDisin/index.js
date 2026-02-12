// pages/record/recordPurify/index.js
Component({

  /**
   * 页面的初始数据
   */
  properties: {
    notesList:{
      type: Array
    },
    disinfection:{
      type: Array
    }
  },
  data: {     
    value: {},
    posFlagArr:['', '一层前', '一层中', '一层后', '二层前', '二层中', '二层后']
    
  },
  methods:{
    toPurify: function (event) {
      console.log(event, "djdjskjksldskssk", this.properties);
      // this.$emit('toNext', event.detail);
      // let value={};
      // value.vehicleid = this.properties.vehicleId;
      // value.posFlagitem = JSON.stringify(this.properties.posFlagitem)
      // this.triggerEvent('toPurify', value);
    },
  }
})

