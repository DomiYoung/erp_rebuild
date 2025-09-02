<template>
  <div>
    <el-dialog :title="title" :visible.sync="dialogHistoryVisible" :append-to-body="true" width="60%">
        <template slot="title">
            <el-row>
                <el-col :span="6">
                    <span class="title-container">{{ title }}</span>
                    <div class="version-container">
                        <div class="version-item pointer" :class="ind == index ? 'active': ''" @click="handleVersion(index)" v-for="(item,index) in versionList" :key="index">
                            <div>{{item.num}}</div>
                            <div>
                                <span>{{item.create_name}} </span>
                                <span>{{item.create_time}}</span>
                            </div>
                        </div>
                    </div>
                </el-col>
                <el-col :span="18">
                    <div style="padding:10px 20px 10px 10px">
                        <div style="margin-bottom:10px">
                            <el-date-picker v-trim v-model="listQuery.value3" type="month" placeholder="账期" value-format="yyyy-MM" format="yyyy-MM" style="width:120px;vertical-align: middle;" @keyup.enter.native="handleFilter"></el-date-picker>
                            <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
                        </div>
                        <CommonTable :list="list" :listQuery="listQuery" :total="total" :fieldConf="fieldConf" height="50vh" :listLoading="listLoading" @refresh="getList">
                            <template slot="template_name" slot-scope="slotProps">
                                <span @click="handleOpenDetail(slotProps.row)" class="cp underline name">
                                    {{ slotProps.row.template_name }}
                                </span>
                            </template>
                        </CommonTable>
                    </div>
                </el-col>
            </el-row>
        </template>
    </el-dialog>
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";

export default {
name:"HistoricalVersion",
directives: {
    waves
},
components: { CommonTable, },
props: {
    id:{
        type: Number
    },
    title:{
        type: String
    }
},
data(){
    return{
        tableKey: 0,
        total: 0,
        listLoading: false, //加载loading
        dialogHistoryVisible: false,
        listQuery: {
            page_size: 50,
            page_no: 1,
            order_by: "",
            direction: "",
        }, //搜索条件
        list: [],
        activeTableRow: {},
        fieldConf: {},
        slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
        ind:'',
        versionList:[
            {
                num: 'V1',
                create_name:'zhanglili',
                create_time:'2020-03-31',
            },
            {
                num: 'V2',
                create_name:'zhanglili',
                create_time:'2020-02-10',
            }
        ]
    }
},
created() {
    this.getList();
},
methods:{
    handleOpen(){
        this.dialogHistoryVisible = true
        this.ind = 0
    },
    // 获取列表
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
    //   GetAsnList({
    //     ...listQuery,
    //     ...tableListQuery
    //   }).then(response => {
        this.listLoading = false;
    //     if (response.data.res_status_code == 0) {
    //       this.list = response.data.res_content.data_list;
    //       this.total = response.data.res_content.total_count;
    //       this.fieldConf = response.data.res_content.field_conf;
    //       if (this.$refs.table) {
    //         this.$refs.table.bodyWrapper.scrollTop = 0;
    //       }
    //     } else {
    //       this.$message({
    //         type: "error",
    //         message: response.data.res_message
    //       });
    //     }
    //   });
    },
    handleFilter(){
        this.listQuery.page_no = 1;
        this.getList();
    },
    handleOpenDetail(row){},
    handleVersion(index){
        this.ind = index
    }
}
}
</script>

<style lang="scss" scoped>
$color1: #616266;
$color2: #dddfe6;
.title-container{
    display:inline-block;
    width:100%;
    height: 50px;
    line-height: 50px;
    font-weight:700;
    color:$color1;
    border-right:1px solid $color2;
    border-bottom:1px solid $color2;
    vertical-align: middle;
    padding-left: 10px;
}
.version-container{
    width: 100%;
    height: calc(50vh + 10px);
    background-color: #eff0f2;
    position: relative;
    overflow: hidden;
    overflow-y: auto;
    .version-item{
        width: 100%;
        height: 50px;
        border-right: 1px solid $color2;
        border-bottom: 1px solid $color2;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        padding: 0 10px;
        color: $color1;
        position: relative;
        transition: all .2s linear;
        div{
            display: inline-block;
            line-height: 50px;
            &:nth-child(1){
                font-size: 18px;
                font-weight: 700;
                text-decoration: underline;
            }
            &:last-child{
                font-size: 14px;
            }
        }
    }
    .active{
        background-color: #fff;
        border-right-color: #fff ;
    }
}
/deep/{
    .el-dialog__header{
        padding: 0;
    }
    .el-dialog__body{
        padding: 0;
    }
}
.name {
  color: #70c1a0;
  text-decoration: underline;
  font-weight: 700;
}
</style>