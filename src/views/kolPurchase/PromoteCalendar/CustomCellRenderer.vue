<template>
  <div>
    <p>{{params.data[params.colDef.field]}}</p>
    <div class="flex_between_end" v-if="completedList && expectList">
      <div class="flex_column_start w48">
        <div v-for="item in completedList" class="wth100 bgred mgB3">
          <span>{{item.name}}:{{item.value}}</span>
        </div>
      </div>
      <div class="flex_column_start w48">
        <div v-for="item in expectList" class="wth100 bggreed mgB3">
          <span>{{item.name}}:{{item.value}}</span>
        </div>
      </div>
      
    </div>
  </div>
</template>

<script>
export default {
  name: 'CustomCellRenderer',
  data() {
    return {
      completedList:[],
      expectList:[]
    };
  },
  created() {
    this.completedList = this.params.data[`${this.params.colDef.field}CompletedList`]
    this.expectList = this.params.data[`${this.params.colDef.field}ExpectList`]
  },
}
</script>

<style lang="scss" scoped>
.bgred{
  background-color: #f8c7c7;
}
.bggreed{
  background-color: rgb(188, 243, 243);
}
</style>