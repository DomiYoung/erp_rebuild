<!--
 * @Descripttion: 货品批次库存
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: Please set LastEditors
 * @LastEditTime: 2021-02-22 14:50:53
-->
<template>
    <div class="table-wrapper">
        <CommonTable height="100%" :list="list" :total="total" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList">
            <template slot="status" slot-scope="slotProps">
                <span v-if="slotProps.row.status == 10">草稿</span>
                <span v-if="slotProps.row.status == 20">确认</span>
                <span v-if="slotProps.row.status == 25">待审核</span>
                <span v-if="slotProps.row.status == 30">审核通过</span>
                <span v-if="slotProps.row.status == 40">在途</span>
                <span v-if="slotProps.row.status == 50">收货中</span>
                <span v-if="slotProps.row.status == 60">收货完成</span>
                <span v-if="slotProps.row.status == 5">已删除</span>
            </template>
        </CommonTable>
    </div>
</template>

<script>
import Apis from "@/api/bhStockControl/getWmsSkuStockList";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, addClac } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "skuPatchStock",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    id: {
      type: [String, Number]
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      fieldConf: {},
      slotProps: {} // commonTable点击右键回传的当前条对应的所有数据
    };
  },
  computed: {},
  watch: {
    id: {
      handler: function(newVal, oldVal) {
        console.log(newVal, oldVal);
        if (newVal != oldVal && newVal) {
          this.getList();
        } else {
          this.list = [];
          this.fieldConf = {};
        }
      },
      deep: true,
      immediate: true
    }
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    addClac,
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      Apis.GetSkuBatchInventory({
        ...listQuery,
        sku_no: this.id
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.fieldConf = response.data.res_content.field_conf;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  },
  destroyed() {} //生命周期 - 销毁完成
};
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
</style>