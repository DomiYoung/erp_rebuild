<template>
  <div>
    <CommonTable
      :list="list"
      :listQuery="listQuery"
      :total="total"
      :fieldConf="fieldConf"
      height="60vh"
      :listLoading="listLoading"
      @refresh="getList"
    >
      <template slot="handle" slot-scope="slotProps">
        <el-button type="text" @click="handleEdit(slotProps.row)"
          >编辑</el-button
        >
        <el-button type="text" @click="handleDelete(slotProps.row)"
          >删除</el-button
        >
      </template>
    </CommonTable>
    <CreateContacts
      ref="CreateContacts"
      :id="activeTableRow.id"
      :isBd="false"
      :celebrityId="objInfo.id"
      :celebrityName="objInfo.nick_name"
      :type="type"
      @handleSuccess="getList"
    ></CreateContacts>
  </div>
</template>

<script>
import CommonTable from "@/components/CommonTable";
import CreateContacts from "./CreateContacts";
import {
  GetCelebrityContactsList,
  DeleteCelebrityContacts
} from "@/api/internetCelebrityRoom/internetCelebrityBD";

export default {
  name: "InternetCelebrityContacts",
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
            this.listQuery.celebrity_id = val.id;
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
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetCelebrityContactsList({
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
    handleEdit(row) {
      this.activeTableRow = row;
      this.$refs["CreateContacts"].handleDiaOpen();
    },
    handleDelete(row) {
      this.$confirm("确定删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteCelebrityContacts(row).then(response => {
            this.listLoading = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功!"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {});
    }
  }
};
</script>
