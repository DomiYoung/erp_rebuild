<template>
  <div>
    <CommonTable
      :list="list"
      :listQuery="listQuery"
      :listLoading="listLoading"
      :total="total"
      :fieldConf="fieldConf"
      height="60vh"
      @refresh="getList"
    >
      <template slot="handle" slot-scope="slotProps">
        <el-button type="text" @click="handleEdit(slotProps.row)"
          >编辑</el-button
        >
        <el-button
          type="text"
          @click="handleDelete(slotProps.row, slotProps.index)"
          >删除</el-button
        >
      </template>
    </CommonTable>
    <CreateContacts
      :obj="activeTableRow"
      ref="CreateContacts"
      :id="activeTableRow.id"
      :isBd="true"
      :celebrityId="objInfo.celebrity_id"
      :celebrityName="objInfo.celebrity_name"
      :type="type"
      @handleSuccess="handleSuccess"
    ></CreateContacts>
  </div>
</template>

<script>
import CommonTable from "@/components/CommonTable";
import CreateContacts from "./CreateContacts";
import {
  GetCelebrityContactsList,
  SaveCelebrityBdTask
} from "@/api/internetCelebrityRoom/internetCelebrityBD";
import { deepClone } from "@/utils/index";

export default {
  name: "InternetCelebrityBDContacts",
  components: { CommonTable, CreateContacts },
  props: {
    objInfo: {
      type: Object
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
        celebrity_id: null,
        bd_id: null
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      type: "edit"
    };
  },
  watch: {
    objInfo: {
      handler(val) {
        if (val) {
          this.$nextTick(() => {
            this.listQuery.bd_id = val.id;
            this.getList();
          });
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    // this.getList();
  },
  methods: {
    deepClone,
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      let listQuery = Object.assign({}, this.listQuery);
      // this.listLoading = true
      GetCelebrityContactsList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading = false
          this.list = [...this.objInfo.contacts_list];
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
    handleEdit(row) {
      this.activeTableRow = row;
      this.$refs["CreateContacts"].handleDiaOpen();
    },
    handleDelete(row, index) {
      this.$confirm("确定删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          let obj = Object.assign({}, this.objInfo);
          let list = deepClone(this.list);
          list.splice(index, 1);
          let contacts_ids = list.map(item => item.id);
          contacts_ids = contacts_ids.join(",");
          this.$set(obj, "contacts_ids", contacts_ids);
          SaveCelebrityBdTask({ ...obj }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功!"
              });
              this.handleSuccess();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {});
    },
    handleSuccess() {
      this.$emit("refresh");
    }
  }
};
</script>
