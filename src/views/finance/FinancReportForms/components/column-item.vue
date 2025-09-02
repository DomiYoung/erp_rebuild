<template>
  <el-table-column
    :label="col.label"
    :prop="col.prop"
    align="left"
    min-width="150"
  >
    <template slot="header" slot-scope="scope">
      <span>
        <span>{{col.label}}</span>
        <span>
          <i class="el-icon-bottom btn" @click.stop="handleHeaderInsertBottom(col, scope.$index)"></i>
          <i class="el-icon-circle-plus-outline btn" @click.stop="handleHeaderInsertRight(col, scope.$index)"></i>
          <i v-if="(!col.parent_guid && financReportFormsTemplate.tableHeaderList.length>1) || col.parent_guid" class="el-icon-remove-outline btn" @click.stop="handleHeaderDelete(col, scope.$index)"></i>
        </span>
      </span>
    </template>
    <template v-if="col.head_children">
      <column-item
        v-for="(item, index) of col.head_children"
        :key="index"
        :col="item"
      ></column-item>
    </template>

    <template slot-scope="scope">
      <span>
        <!-- {{scope.row}} -->
        <span v-if="scope.row[col.prop] && scope.row[col.prop].label">{{scope.row[col.prop].label}}</span>
        <span>
          <i class="el-icon-bottom btn" @click.stop="handleCellInsertBottom(scope.row, scope.$index)"></i>
          <i class="el-icon-circle-plus-outline btn" @click.stop="handleCellInsertRight(scope.row, scope.$index)"></i>
          <i class="el-icon-remove-outline btn" v-if="(!scope.row.parent_guid && financReportFormsTemplate.tableDataList.length>1) || (scope.row.parent_guid)"
          @click.stop="handleCellDelete(scope.row, scope.$index)"></i>
        </span>
      </span>
    </template>
  </el-table-column>
</template>

<script>
import { mapMutations, mapState } from 'vuex';
import _ from 'lodash';
export default {
  name: "columnItem",
  props: {
    col: {
      type: Object,
    },
  },
  mounted() {
  },
  data () {
    return {
      colIndex: null, // 点击列在当前list中的位置
      configFormData: {
        id: '', // 单元格id
        label: '名称',
        data_from: 'text', // 数据来源
        formula: '',
        data_type: 'string', // 数据类型
        bold: '0', // 是否加粗
        merge_cell: '0', // 是否合并
        backgroud_color: '#fff',
        text_color: '#000',
        param: '',
      },
    }
  },
  computed: mapState({
    financReportFormsTemplate: state => state.financReportFormsTemplate,
  }),
  methods: {
    handleHeaderInsertBottom(column, $index) {
      const list = [...this.financReportFormsTemplate.tableHeaderList];
      while (list.length) {
        const tmp = list.shift();
        if(!tmp.head_children) {
          tmp.head_children = [];
        }
        if (tmp.guid === column.guid) { // 找到点击单元格的obj
          let obj = _.cloneDeep(column);
          obj.head_children = [];
          obj.guid = this.initGuid();
          // 添加prop
          let index = this.financReportFormsTemplate.columnIndex;
          obj.prop = `y${index}`;
          this.setColumnIndex({columnIndex: index + 1});
          // 添加parent_guid
          obj.parent_guid = tmp.guid;
          // 表体新增字段
          this.setPropForTableDataList(obj);
          tmp.head_children.push(obj);
          this.$nextTick(() => {
            this.$forceUpdate();
          })
          return;
        }
        list.push(...(tmp.head_children || []));
      }
    },
    handleHeaderInsertRight(column, $index) {
      const list = [...this.financReportFormsTemplate.tableHeaderList];
      while (list.length) {
        const tmp = list.shift();
        let obj = _.cloneDeep(column);
        obj.guid = this.initGuid();
        let index = this.financReportFormsTemplate.columnIndex;
        obj.prop = `y${index}`;
        this.setColumnIndex({columnIndex: index + 1});
        if(!obj.head_children) {
          obj.head_children = [];
        }
        
        if(!column.parent_guid) { // 如果是顶层
          if(obj.head_children.length) {
            this.setGuidAfresh(obj.head_children, obj.guid); // 递归添加guid,传入当前的guid作为子的parent_guid
            this.setColumnIndexAfresh(obj.head_children); // 递归添加prop
          }
          // 表体新增字段
          this.setPropForTableDataList(obj);
          this.colIndex = this.financReportFormsTemplate.tableHeaderList.indexOf(column);
          this.financReportFormsTemplate.tableHeaderList.splice(this.colIndex+1, 0, obj);
          this.$nextTick(() => {
            this.$forceUpdate();
          })
          return
        }else if (tmp.guid === column.parent_guid) { // 找到点击单元格的父级
          if(obj.head_children.length) {
            this.setGuidAfresh(obj.head_children, tmp.guid); // 递归添加guid
            this.setColumnIndexAfresh(obj.head_children); // 递归添加prop
          }
          // 表体新增字段
          this.setPropForTableDataList(obj);
          this.colIndex = tmp.head_children.indexOf(column);
          obj.parent_guid = tmp.guid;
          tmp.head_children.splice(this.colIndex+1, 0, obj);
          this.refreshTable();
          return;
        }
        list.push(...(tmp.head_children || []));
      }
    },
    handleHeaderDelete(column, $index){
      const list = [...this.financReportFormsTemplate.tableHeaderList];
      while (list.length) {
        const tmp = list.shift();
        if(!column.parent_guid) {
          this.colIndex = this.financReportFormsTemplate.tableHeaderList.indexOf(column);
          this.financReportFormsTemplate.tableHeaderList.splice(this.colIndex, 1);
          return this.refreshTable();
        }else if (tmp.guid === column.parent_guid) {
          this.colIndex = tmp.head_children.indexOf(column);
          tmp.head_children.splice(this.colIndex, 1);
          return this.refreshTable();
        }
        list.push(...(tmp.head_children || []));
      }
    },
    // 重新设置guid
    setGuidAfresh(list, guid) {
      list.forEach(element => {
        this.$set(element, "parent_guid", guid);
        this.$set(element, "guid", this.initGuid());
        if (element.children) {
          this.setGuidAfresh(element.children, element.guid);
        }
      });
    },
    // 新增列设置prop
    setColumnIndexAfresh(list) {
      list.forEach(item => {
        let index = this.financReportFormsTemplate.columnIndex;
        let prop = `y${index}`
        item.prop = prop;
        // 表体新增字段
        this.setPropForTableDataList(item);
        this.setColumnIndex({columnIndex: index + 1});
        if (item.children) {
          this.setColumnIndexAfresh(item.children);
        }
      })
    },
    // 新增列给表体新增prop
    setPropForTableDataList(obj, list=this.financReportFormsTemplate.tableDataList) {
      list.forEach(item => {
        item[obj.prop] = _.cloneDeep(this.configFormData);
        if (item.children) {
          this.setPropForTableDataList(obj, item.children);
        }
      })
    },
    // row添加children
    handleCellInsertBottom(row, index) {
      const list = [...this.financReportFormsTemplate.tableDataList];
      while (list.length) {
        const tmp = list.shift();
        if(!tmp.children) {
          tmp.children = [];
        }
        if (tmp.guid === row.guid) { // 找到点击单元格的obj
          let obj = _.cloneDeep(row);
          obj.children = [];
          obj.guid = this.initGuid();
          let rowIndex = this.financReportFormsTemplate.rowIndex;
          obj.id = rowIndex;
          this.setRowIndex({rowIndex: rowIndex + 1});
          // 添加parent_guid
          obj.parent_guid = tmp.guid;

          tmp.children.push(obj);
          this.refreshTable();
          return;
        }
        list.push(...(tmp.children || []));
      }
    },
    // 添加row
    handleCellInsertRight(row, $index) {
      const list = [...this.financReportFormsTemplate.tableDataList];
      while (list.length) {
        const tmp = list.shift();
        let obj = _.cloneDeep(row);
        obj.guid = this.initGuid();
        let rowIndex = this.financReportFormsTemplate.rowIndex;
        obj.id = rowIndex;
        this.setRowIndex({rowIndex: rowIndex + 1});
        if(!obj.children) {
          obj.children = [];
        }
        if(!row.parent_guid) { // 如果是顶层
          if(obj.children.length) {
            this.setGuidAfresh(obj.children, obj.guid); // 递归添加guid,传入当前的guid作为子的parent_guid
            this.setRowIdAfresh(obj.children);
          }
          this.colIndex = this.financReportFormsTemplate.tableDataList.indexOf(row);
          this.financReportFormsTemplate.tableDataList.splice(this.colIndex, 0, obj);
          this.refreshTable();
          return
        }else if (tmp.guid === row.parent_guid) { // 找到点击单元格的父级
          if(obj.children.length) {
            this.setGuidAfresh(obj.children, tmp.guid); // 递归添加guid
            this.setRowIdAfresh(obj.children);
          }
          this.colIndex = tmp.children.indexOf(row);
          obj.parent_guid = tmp.guid;
          tmp.children.splice(this.colIndex, 0, obj);
          this.refreshTable();
          return;
        }
        list.push(...(tmp.children || []));
      }
    },
    handleCellDelete(row, $index) {
      const list = [...this.financReportFormsTemplate.tableDataList];
      while (list.length) {
        const tmp = list.shift();
        if(!row.parent_guid) {
          this.colIndex = this.financReportFormsTemplate.tableDataList.indexOf(row);
          this.financReportFormsTemplate.tableDataList.splice(this.colIndex, 1);
          return this.refreshTable();
        }else if (tmp.guid === row.parent_guid) {
          this.colIndex = tmp.children.indexOf(row);
          tmp.children.splice(this.colIndex, 1);
          return this.refreshTable();
        }
        list.push(...(tmp.children || []));
      }
    },
    // 复制行的时候重新给id
    setRowIdAfresh(list) {
      list.forEach(item => {
        let index = this.financReportFormsTemplate.rowIndex;
        item.id = index;
        this.setRowIndex({rowIndex: index + 1});
        if (item.children) {
          this.setRowIdAfresh(item.children);
        }
      })
    },
    initGuid() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(
        c
      ) {
        var r = (Math.random() * 16) | 0,
          v = c == "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    },
    refreshTable() {
      // 使table重新渲染
      this.financReportFormsTemplate.tableHeaderList.push({});
      this.financReportFormsTemplate.tableHeaderList.pop();
      this.financReportFormsTemplate.tableDataList.push({});
      this.financReportFormsTemplate.tableDataList.pop();
    },
    ...mapMutations({
      setRowIndex: 'setRowIndex',
      setColumnIndex: 'setColumnIndex',
      setHeaderInsertBottom: 'setHeaderInsertBottom',
      setHeaderInsertRight: 'setHeaderInsertRight',
    })
  }
};
</script>

<style scoped>
.btn {
  padding: 0 3px;
  cursor: pointer;
}
</style>