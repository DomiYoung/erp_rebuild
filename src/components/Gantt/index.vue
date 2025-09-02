<template>
  <div ref="gantt"></div>
</template>
<script>
import { gantt } from 'dhtmlx-gantt'
import 'dhtmlx-gantt/codebase/dhtmlxgantt.css'
import { parseTime } from '@/utils/index'

export default {
  name: 'Gantt',
  props: {
    tasks: {
      type: Object,
      default() {
        return { data: [], links: [] }
      }
    },
    scroll: {
      type: Object,
      default() {
        return {}
      }
    }
  },
  data() {
    return {
    }
  },
  mounted() {
    window.handleOpenDetail = this.handleOpenDetail
  },
  methods: {
    // 任务详情
    handleOpenDetail(flag, id, task_id, project_id) {
      // 1添加 3查看
      const path = flag == 1 ? '/pms/addTaskListDetail/PmsProjectTaskOrder' : '/pms/viewTaskListDetail/PmsProjectTaskOrder'
      this.$router.push({
        path: path,
        query: {
          id: id,
          task_id: task_id,
          project_id: project_id,
          task_sub_type: '1',
          flag: flag, // 1 新增, 2 编辑 3查看 4复制
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    setConfig() {
      const _this = this
      gantt.config.readonly = true // 只读模式
      gantt.config.auto_types = false // 自动将带有子任务的任务转换为项目，将没有子任务的项目自动转换回任务
      gantt.config.show_errors = false
      gantt.config.deepcopy_on_parse = true
      // gantt.config.work_time = true
      // gantt.config.autosize = true // 强制甘特图自动更改其大小以显示所有任务而无需滚动
      gantt.config.columns = [
        { name: 'wbs', label: '#', width: 50, align: 'center', template: gantt.getWBSCode },
        { name: 'text', label: '任务名称', tree: true, width: 170,
          template: function(obj) {
            return `<a rel="noopener noreferrer" style='width:112px' class='underline back_url_color text_ellipsis' onclick="handleOpenDetail(3,'${obj.id}','','')">${obj.text}</a>`
          }
        },
        { name: 'start_date', label: '开始时间', align: 'center', width: 90,
          template: function(obj) {
            return `${parseTime(obj.start_date, '{y}-{m}-{d}')}`
          }
        },
        { name: 'end_date', label: '结束时间', align: 'center', width: 90,
          template: function(obj) {
            if (obj.type != 'milestone') {
              return `${parseTime(new Date(obj.end_date.valueOf() - 1), '{y}-{m}-{d}')}`
            } else {
              return ''
            }
          } },
        { name: 'execution_status_name', label: '状态', align: 'center', width: 60 },
        { name: 'executor_name', label: '执行人', align: 'left', width: 60,
          template: function(obj) {
            return `<span class='text_ellipsis' style='width:60px' >${obj.executor_name}</span>`
          }
        },
        { name: 'director_name', label: '负责人', align: 'left', width: 60,
          template: function(obj) {
            return `
              <span class='text_ellipsis' style='width:60px' >${obj.director_name}</span>
            `
          }
        },
        { name: 'addTask', label: '+', align: 'center', width: 40,
          template: function(obj) {
            if (obj.task_sub_type == 3 && obj.is_director == 1) {
              return `<span class='pointer fz-ll bold' onclick="handleOpenDetail(1,'${obj.id}','${obj.task_id}','${obj.project_id}')">+</span>`
            } else {
              return ''
            }
          }
        }
      ]
      gantt.config.layout = {
        css: 'left-container',
        rows: [
          {
            cols: [
              { view: 'grid', id: 'grid', scrollX: 'scrollHor', scrollY: 'scrollVer' },
              { resizer: true, width: 1 },
              { view: 'timeline', id: 'timeline', scrollX: 'scrollHor', scrollY: 'scrollVer' },
              { view: 'scrollbar', scroll: 'y', id: 'scrollVer' }
            ]
          },
          { view: 'scrollbar', scroll: 'x', id: 'scrollHor', height: 20 }
        ]
      }
      gantt.plugins({
        tooltip: true,
        marker: true // 状态线
      })
      // 状态线
      const startDate = this.tasks.data[0] && this.tasks.data[0].start_date
      const start = new Date(startDate)
      const today = new Date()
      gantt.addMarker({
        start_date: start,
        css: 'ProjectstartDate',
        text: '启动'
      })
      gantt.addMarker({
        start_date: today,
        css: 'ProjectTodayDate',
        text: '今天'
      })

      gantt.config.scale_height = 50 // 设置时间刻度的高度和网格的标题
      gantt.config.scales = [ // 表头
        { unit: 'month', step: 1, format: '%Y-%m' },
        { unit: 'day', step: 1, format: '%d' }
      ]

      // 当task的长度改变时，自动调整图表坐标轴区间用于适配task的长度
      gantt.config.fit_tasks = true

      // 从后端过来的数据格式化
      gantt.config.xml_date = '%Y-%m-%d'

      // 任务条显示内容
      gantt.templates.task_text = function(start, end, task) {
        return '<div class="text_ellipsis w100">' + task.text + '(' + task.duration + '天)' + '</div>'
      }
      // 悬浮
      gantt.templates.tooltip_text = function(start, end, task) {
        var end_date = task.type == 'milestone' ? '' : parseTime(new Date(end.valueOf() - 1), '{y}-{m}-{d}')
        var duration = task.type == 'milestone' ? '' : task.duration + '(天)'
        return '<div style="width:300px"><div style="display:flex;"><b>任务名称:</b><span style="white-space:pre-wrap;clear:both;word-break: break-all"> ' + task.text +
        '</span></div><div style="display:flex;"><b>开始时间:</b><span style="white-space:pre-wrap;clear:both;word-break: break-all"> ' + parseTime(start, '{y}-{m}-{d}') +
        '</span></div><div style="display:flex;"><b>结束时间:</b><span style="white-space:pre-wrap;clear:both;word-break: break-all"> ' + end_date +
        '</span></div><div style="display:flex;"><b>持续时间:</b><span style="white-space:pre-wrap;clear:both;word-break: break-all"> ' + duration +
        '</span></div><div style="display:flex;"><b>负责人:</b><span style="white-space:pre-wrap;clear:both;word-break: break-all"> ' + task.director_name +
        '</span></div><div style="display:flex;"><b>执行人:</b><span style="white-space:pre-wrap;clear:both;word-break: break-all"> ' + task.executor_name +
        '</span></div><div style="display:flex;"><b>描述:</b><span style="white-space:pre-wrap;clear:both;word-break: break-all">' + task.toolTipsTxt + '</span></div></div>'
      }
      // 里程碑
      // gantt.config.lightbox.sections = [
      //   { name: 'description', height: 70, map_to: 'text', type: 'textarea' },
      //   { name: 'type', type: 'typeselect', map_to: 'type' },
      //   { name: 'time', height: 72, type: 'duration', map_to: 'auto' }
      // ]
      gantt.templates.rightside_text = function(start, end, task) {
        if (task.type == 'milestone') {
          return task.text
        }
        return ''
      }
      gantt.config.order_branch = false // 该选项允许在父分支中拖动任务,并允许您的用户在任何地方创建里程碑,然后将它们拖动到正确的位置。
      // 打开父级
      gantt.attachEvent('onTaskOpened', function(id) {
        // any custom logic here
        _this.$emit('getChildrenList', id)
      })
      // 甘特图滚动
      gantt.attachEvent('onGanttScroll', function(left, top) {
        // any custom logic here
        _this.$emit('getScrollTop', { left, top })
      })
      gantt.i18n.setLocale('cn') // 本土化

      // 包含结束日期
      gantt.templates.task_end_date = function(date) {
        return gantt.templates.task_date(new Date(date.valueOf() - 1))
      }
      var gridDateToStr = gantt.date.date_to_str('%Y-%m-%d')
      gantt.templates.grid_date_format = function(date, column) {
        if (column === 'end_date') {
          return gridDateToStr(new Date(date.valueOf() - 1))
        } else {
          return gridDateToStr(date)
        }
      }

      // 按需加载
      gantt.config.branch_loading = true
      gantt.config.branch_loading_property = 'has_child'
    },
    getGanttInit() {
      gantt.clearAll()
      this.setConfig()
      gantt.init(this.$refs.gantt)
      gantt.parse(this.tasks)
      gantt.scrollTo(this.scroll.left, this.scroll.top) // scrolls container both horizontally and vertically
    },
    clearAll() {
      gantt.clearAll()
    }
  }
}
</script>

<style scoped lang='scss'>
/deep/ .ProjectstartDate {
  background: pink;
}
/deep/ .ProjectTodayDate {
  background: #3c9445;
}
/deep/.gantt_row.gantt_row_project{
  //  background-color:#fafafa;
  font-weight: bold;
}
/deep/ .gantt_grid_scale .gantt_grid_head_cell{
  border-right: 1px solid #cecece!important;
}
</style>
