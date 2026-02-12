// pages/record/recordPurify/index.js
Component({

  /**
   * 页面的初始数据
   */
  properties: {
    purifyList:{
      type: Array
    }
  },
  data: {     
    value: {}
    
  },
  methods:{
    toPurify: function (event) {
      console.log(event.currentTarget.dataset['vehicleid'], "djdjskjksldskssk", this.properties.purifyList);
      // this.$emit('toNext', event.detail);
      let value={};
      value.vehicleId = event.currentTarget.dataset['vehicleid'];
      // console.log( index,"this.properties.purifyList");
      // console.log( this.properties.purifyList[index].vehicleId, index,"djdjskjksldskssk", this.properties.purifyList); 
      // value.vehicleid = this.properties.purifyList[index].vehicleId;
      
      // value.purifyList = JSON.stringify(this.properties.purifyList)
      this.triggerEvent('toPurify', value);
    },
  }
})

