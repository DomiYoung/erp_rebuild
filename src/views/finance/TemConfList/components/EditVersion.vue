<template>
  <div>
    <el-dialog
      title="查看编辑版本"
      :visible.sync="dialogEditVisible"
      :append-to-body="true"
      width="60%"
    >
      <CommonTable
        :list="list"
        :listQuery="listQuery"
        :total="total"
        :fieldConf="fieldConf"
        height="50vh"
        :listLoading="listLoading"
        @refresh="getList"
      >
        <template slot="template_status" slot-scope="slotProps">
          <div class="is_run">
            <tag :scene="changeType(slotProps.row)[1]" class="is pointer" @click="handleStatus(slotProps.row)">{{
              changeType(slotProps.row)[0]
            }}</tag>
            <tag :scene="changeType1(slotProps.row)[1]" class="not pointer">{{
              changeType1(slotProps.row)[0]
            }}</tag>
          </div>
        </template>
      </CommonTable>
    </el-dialog>
  </div>
</template>

<script>
import CommonTable from "@/components/CommonTable";
import { GetEditTemplateExcelList } from "@/api/finance";

export default {
  name: "EditVersion",
  components: { CommonTable },
  props: {
    id: {
      type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      dialogEditVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
    };
  },
  created() {},
  watch:{},
  methods: {
    handleOpen() {
      this.dialogEditVisible = true;
      this.getList();
    },
    // 获取列表
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      // let listQuery = Object.assign({}, this.listQuery);
      let listQuery = {};
      listQuery.id = this.id
        GetEditTemplateExcelList({
          ...listQuery,
          ...tableListQuery
        }).then(response => {
      this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.fieldConf = response.data.res_content.field_conf;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    changeType(row) {
      let returnVal = [];
      this.baseInfo.template_status &&
        this.baseInfo.template_status.forEach(element => {
          if (element.value == row.template_status) {
            returnVal.push(element.name);
            returnVal.push(element.style_label);
          }
        });
      return returnVal;
    },
    changeType1(row) {
      let returnVal = [];
      let arr = [
        {
          name: "设为禁用",
          value: "20",
          memo: "模板状态",
          style_label: "cancel"
        },
        {
          name: "设为启用",
          value: "10",
          memo: "模板状态",
          style_label: "success"
        }
      ];
      arr &&
        arr.forEach(element => {
          if (element.value == row.template_status) {
            returnVal.push(element.name);
            returnVal.push(element.style_label);
          }
        });
      return returnVal;
    },
    handleStatus(){}
  }
};
</script>

<style lang="scss" scoped>
.is_run span {
  transition: auto;
}
.not {
  display: none;
}
.is_run:hover {
  .not {
    display: inline;
  }
  .is {
    display: none;
  }
}
</style>
