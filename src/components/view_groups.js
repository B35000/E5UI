/* eslint-disable jsx-a11y/anchor-has-content */
/* eslint-disable jsx-a11y/heading-has-content */
// Copyright (c) 2023 - Present, Bry Onyoni
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. IN NO EVENT
// SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
// IN THE SOFTWARE.
import React, { Component } from 'react';
// import Keyboard from "react-keyboard";

// import CanvasJSReact from './../externals/canvasjs.react';
import E5EmptyIcon from './../assets/e5empty_icon.png';
import empty_image from './../assets/default_image_background.png'
import ImageList from '@mui/material/ImageList';
import ImageListItem from '@mui/material/ImageListItem';
import Linkify from "linkify-react";
import Markdown from 'react-markdown'
import { motion, AnimatePresence } from "framer-motion";

import Rating from 'react-rating';
import { FaStar } from 'react-icons/fa';

import { Chart as ChartJS, CategoryScale, LogarithmicScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler, Legend, } from 'chart.js';
import { Line } from 'react-chartjs-2';
import words from 'profane-words'
import * as naughtyWords from 'naughty-words';

import readingTime from 'reading-time';
import removeMarkdown from 'remove-markdown';


var bigInt = require("big-integer");

// Register Chart.js components
ChartJS.register( CategoryScale, LinearScale, LogarithmicScale, PointElement, LineElement, Title, Tooltip, Filler, Legend );

// var CanvasJSChart = CanvasJSReact.CanvasJSChart; //no longer used


function urlify(text) {
    var urlRegex = /(https?:\/\/[^\s]+)/g;
    
    return text.replace(urlRegex, function(url) {
        var hyperlink = url;
        if(!hyperlink.match('^https?:\/\/')){
            hyperlink = 'http://' + hyperlink;
        }
        return '<a className="blue" href="' + url + '" target="_blank">' + url + '</a>'

    })
    // or alternatively
    
}

function number_with_commas(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

class ViewGroups extends Component {
      
    state = {
        keyboard_showing: false,
        animate: false,
        screen_width:0,
        number_line_switch: false,
        markdown_expanded: false,
        markdown_needs_toggle: false,
    };

    constructor(props) {
        super(props);
        this.chart = React.createRef()
        this.screen = React.createRef();
        this.markdown_content_ref = React.createRef();
        this.markdown_collapsed_height = 250;
    }

    componentDidUpdate(prevProps){
        if (prevProps.object_data !== this.props.object_data) {
            if (this.chart.current && this.props.item_id == '6') {
                if(this.props.object_data['always_update_chart_plugins'] == true){
                    this.update_chart_plugins(this.props.object_data)
                }
                else if(prevProps.theme['primary_text_color'] != this.props.theme['primary_text_color'] || this.props.graph_type != prevProps.graph_type){
                    this.update_chart_plugins(this.props.object_data)
                }
                else if(prevProps.object_data['dataPoints'] != this.props.object_data['dataPoints'] || prevProps.object_data['final_data_points'] != this.props.object_data['final_data_points']){
                    this.update_chart_plugins(this.props.object_data)
                }
            }
            // this.setState({ markdown_expanded: false }, this.check_markdown_overflow);
        }
        else {
            this.check_markdown_overflow();
        }
    }

    componentDidMount(){
        this.setState({screen_width: this.screen.current.offsetWidth})
        this.check_markdown_overflow();
    }

    render(){
        return(
            <div ref={this.screen}>
                {this.render_detail_item(this.props.item_id, this.props.object_data)}
            </div>
        )
    }

    linkifyOptions = {
        render: {
            url: ({ attributes, content }) => (
                <a
                {...attributes}
                onClick={(e) => this.handleLinkClick(e.target.href, e)}
                style={{ color: this.props.theme['secondary_text_color'], cursor: "pointer" }}
                className="custom-link"
                >
                {content}
                </a>
            )
        }
    };

    markdown_components = {
        p: ({ node, ...props }) => {
            // console.log('markdown',props.children)
            const text = props.children

            const processed = typeof text === "string" ? this.split_text(text).map((part, i) => (this.check_if_is_link(part) || this.check_if_is_account_link(part)) ? (
                    <span key={i} style={{'width': 'fit-content', 'background-color': this.props.theme['tag_background_color'], 'border-radius': '7px', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['tag_shadow'], cursor: 'pointer'}} onClick={() => this.when_e5_link_tapped(part, this.check_if_is_link(part), this.check_if_is_account_link(part))}>
                        <span style={{'color': this.props.theme['tag_text_color'], 'font-size': '12px', 'padding':' 3px 11px 3px 11px', 'text-align': 'justify', 'font-family': this.props.font}} className="text-center">{part}</span>
                    </span>
                    
                ) : (
                    <React.Fragment key={i}>{this.mask_word_if_censored(part)}</React.Fragment>
                )
            ) : props.children;

            return (
                <p style={{ color: this.props.theme['secondary_text_color'], wordWrap: 'normal' }}>{processed}</p>
            );
        },

        h1: ({ node, ...props }) => <h1 style={{ color:this.props.theme['primary_text_color'], 'font-family': this.props.font }} {...props} />,

        h2: ({ node, ...props }) => <h2 style={{ color: this.props.theme['primary_text_color'], 'font-family': this.props.font }} {...props} />,

        h3: ({ node, ...props }) => <h3 style={{ color: this.props.theme['primary_text_color'], 'font-family': this.props.font }} {...props} />,

        h4: ({ node, ...props }) => <h4 style={{ color: this.props.theme['primary_text_color'], 'font-family': this.props.font }} {...props} />,

        h5: ({ node, ...props }) => <h5 style={{ color: this.props.theme['primary_text_color'], 'font-family': this.props.font }} {...props} />,

        h6: ({ node, ...props }) => <h6 style={{ color: this.props.theme['primary_text_color'], 'font-family': this.props.font }} {...props} />,

        li: ({ node, ...props }) => <li style={{ color: this.props.theme['secondary_text_color'], 'font-family': this.props.font }} {...props} />,

        a: ({ node, ...props }) => <a style={{ color: this.props.theme['secondary_text_color'], 'text-decoration':'underline', cursor: 'pointer', 'font-family': this.props.font}} {...props} href={undefined} onMouseDown={(e) => this.handleLinkClick(props.href, e)} />,

        hr: ({ node, ...props }) => <hr style={{ color: this.props.theme['line_color'] }} {...props} />,

        br: ({ node, ...props }) => <br style={{ color: this.props.theme['line_color'] }} {...props} />,

        img: ({ node, ...props }) => ( <img onClick={() => this.when_image_clicked([props.src], 0)} src={this.get_image_from_file(props.src)} alt={props.alt || "e"} style={{ width: 'auto', maxWidth:'100px', height: 'auto', 'border-radius': '10px' }} /* {...props} */ /> ),

        code: ({ node, inline, className, children, ...props }) => {
            const isBlock = node?.position?.start.line !== node?.position?.end.line || className;
            const background_color = isBlock ? 'transparent' : this.props.theme['markdown_code_background'];
            return(
                <code {...props} style={{ color: this.props.theme['primary_text_color'], backgroundColor: background_color, 'border-radius': '3px', 'padding':'0px 4px 0px 4px', 'box-shadow': '0px 0px 0px 0px '+this.props.theme['tag_shadow']}}>{children}</code>
            );
        },

        pre: ({ children }) => (
            <pre style={{ backgroundColor: this.props.theme['markdown_code_container_background'], padding: '12px', overflowX: 'auto', borderRadius: '10px' }}>{children}</pre>
        ),
    }

    check_markdown_overflow = () => {
        const el = this.markdown_content_ref.current;
        if (!el) return;
        const needs_toggle = el.scrollHeight > this.markdown_collapsed_height + 5;
        if (needs_toggle !== this.state.markdown_needs_toggle) {
            this.setState({ markdown_needs_toggle: needs_toggle });
        }
    };

    toggle_markdown_expanded = () => {
        this.setState(prev => ({ markdown_expanded: !prev.markdown_expanded }));
    };









    /* renders the specific element in the post or detail object */
    render_detail_item(item_id, object_data){
        var background_color = this.props.theme['view_group_card_item_background2'];
        var border_radius = '7px';
        var font = 'Sans-serif';
        var tag_background_color = this.props.theme['tag_background_color'];
        var tag_shadow = this.props.theme['tag_shadow'];
        // var E5EmptyIcon = 'https://nftstorage.link/ipfs/bafkreib7qp2bgl3xnlgflwmqh7lsb7cwgevlr4s2n5ti4v4wi4mcfzv424'

        const check_if_is_link = (part) => {
            const num = part.startsWith('e') ? parseInt(part.replace('e',''), 10): parseInt(part, 10);
            return !isNaN(num) && num > 1000 && part.startsWith('e') && (part.match(/e/g) || []).length == 1;
        }

        const check_if_is_account_link = (part) => {
            return isNaN(part.replace('@', '')) && part.startsWith('@') && (part.match(/@/g) || []).length == 1;
        }

        if(item_id=='0'){/* line */
            /* {this.render_detail_item('0')} */
            return(
                <div style={{height:'1px', 'background-color':this.props.theme['line_color'], 'margin': '20px 20px 20px 20px', 'border-radius': '1px'}}/>
            );
        }
        else if(item_id=='1'){/* tags */
            /* {this.render_detail_item('1', {'active_tags':tags, 'index_option':'indexed'})} */
            var active_tags = ['tag1','tag2','tag3']
            var when_tapped = 'null'
            var selected_tags = []
            var masked = false;
            if(object_data != null || object_data['active_tags'] != null){
              active_tags = object_data['active_tags']
              if(object_data['index_option'] == 'indexed'){
                tag_background_color = this.props.theme['indexed_tag_background'];
              }
              if(object_data['when_tapped'] != null){
                when_tapped = object_data['when_tapped']
              }
              if(object_data['active_tags'].length == 0){
                active_tags = ['e'];
                when_tapped = 'null'
              }
              if(object_data['selected_tags'] != null && object_data['selected_tags'].length != 0){
                selected_tags = object_data['selected_tags']
              }
              if(object_data['masked'] != null){
                masked = object_data['masked']
              }
            }
            return (
                <div className="swiper-no-swiping" onTouchStart={(e) => e.stopPropagation()} onTouchMove={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()} onMouseMove={(e) => e.stopPropagation()} style={{'margin':'0px 0px 0px 5px','padding': '5px 0px 7px 0px', width: '99%', 'background-color': 'transparent','border-radius': border_radius, height:'40px'}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 5px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '13px', 'margin':'0px 0px 5px 0px','overflow-y': 'hidden', 'scrollbar-width': 'none'}}>
                        <AnimatePresence initial={true}>
                            {active_tags.map((item, index) => (
                                <motion.li key={'tag'+item+index} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{'display': 'inline-block', 'padding': '5px 5px 5px 1px', '-ms-overflow-style': 'none', height:40}}>
                                    <div>
                                        <div style={{'background-color': this.get_tag_color(item, selected_tags, tag_background_color), 'border-radius': '19px', 'box-shadow': '0px 0px 1px 1px '+tag_shadow, cursor: 'pointer'}} onClick={()=> this.when_tag_item_clicked(item, index, when_tapped)}>
                                            <p style={{'color': this.get_tag_text_color(item, selected_tags, this.props.theme['tag_text_color']), 'font-size': '14px', 'padding':' 4px 17px 4px 17px', 'text-align': 'justify', 'font-family': this.props.font}} className="text-center">{this.mask_item_if_enabled(masked, item)}</p>
                                        </div>
                                    </div>
                                </motion.li>
                            ))}
                        </AnimatePresence>
                  </ul>
                </div>
            );
        }
        else if(item_id=='2'){/* number */
            //'':{'style':'','title':'', 'subtitle':'', 'barwidth':'', 'number':'', 'relativepower':''},
            /* {this.render_detail_item('3', {'style':'','title':'', 'subtitle':'', 'barwidth':'', 'number':'', 'relativepower':''})} */
            var style = object_data != null ? object_data['style']: 'l'
            var title = object_data != null ? object_data['title']:'Post Block Number'
            var subtitle = object_data != null ? object_data['subtitle']:'depth'
            var barwidth = object_data != null ? object_data['barwidth']:'84%'
            var number = object_data != null ? object_data['number']:'123,445,555'
            var barcolor = this.props.theme['bar_color']
            var relativepower = object_data != null ? object_data['relativepower']:'500 blocks'

            if(object_data != null && object_data['number_when_tapped'] != null && this.state.number_line_switch == true){
                number = object_data['number_when_tapped']
            }
            
            if(number == 0){
                number = '000'
            }

            var image = object_data != null ? object_data['image'] : null
            if(this.props.token_name_thumbnail_directory != null && this.props.token_name_thumbnail_directory[title] != null){
                image = this.props.token_name_thumbnail_directory[title]
            }
            else if(this.props.e5s != null){
                const e5_value = Object.keys(this.props.e5s).filter((e5_id) => {
                    return (e5_id != 'data' && this.props.e5s[e5_id].token == title)
                })
                if(e5_value.length > 0){
                    image = this.props.e5s[e5_value[0]].ether_image
                }
            }

            const number_ui = () => {
                if(style == 's'){
                    return (
                        <div style={{'margin': '0px 10px 0px 10px'}}>
                            <div style={{ height: 3, width: "100%", 'border-radius': '5px', 'box-shadow': '0px 0px 1px 1px '+this.props.theme['bar_shadow'], 'margin': '0px 0px 4px 0px' }}>
                                <div className="progress" style={{ height: 3, width: "100%", 'background-color': this.props.theme['linebar_background_color'] }}>
                                    <div className="progress-bar" role="progressbar" style={{ width: barwidth, 'background-image': 'none','background-color': barcolor, 'border-radius': '0px 3px 3px 0px' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                </div>
                            </div>

                            <div onClick={() => this.when_number_relativepower_clicked()} className="row">
                                <div className="col-9" style={{'padding': '0px 0px 0px 14px' }}> 
                                    <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '10px', height: '100%', 'font-family': this.props.font}} className="fw-bold">{number}</p>
                                </div>
                                <div className="col-3" style={{'padding': '0px 15px 0px 0px' }}>
                                    <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '9px', height: '100%', 'padding-top':' 1px', 'font-family': this.props.font}} className="text-end">{relativepower}</p>
                                </div>
                            </div>
                        </div>
                    );
                }else{
                    return (
                        <div style={{'margin': '5px 20px 0px 15px'}}>
                            <div className="row">
                                <div className="col-10" style={{'padding': '0px 0px 0px 14px' }}> 
                                    <div style={{'display': 'flex','flex-direction': 'row'}}>
                                        <p style={{'color': this.props.theme['primary_text_color'], 'font-size': '11px', height: 7, 'font-family': this.props.font}} className="fw-bold">{title}</p>
                                        {this.render_text_image(image, ['','','','','', 14], '50%', true)}
                                    </div>
                                </div>
                                <div className="col-2" style={{'padding': '0px 15px 0px 0px' }}>
                                    <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '11px', height: 7, 'padding-top':' 0.5px', 'font-family': this.props.font}} className="text-end">{subtitle}</p>
                                </div>
                            </div>
                            
                            <div style={{ height: 3, width: "100%", 'border-radius': '5px', 'box-shadow': '0px 0px 2px 1px '+this.props.theme['bar_shadow'], 'margin': '0px 0px 4px 0px' }}>
                                <div className="progress" style={{ height: 3, width: "100%", 'background-color': this.props.theme['linebar_background_color'] }}>
                                    <div className="progress-bar" role="progressbar" style={{ width: barwidth, 'background-image': 'none','background-color': barcolor, 'border-radius': '0px 3px 3px 0px' }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-9" style={{'padding': '0px 0px 0px 14px' }}> 
                                    <p onClick={() => this.when_number_relativepower_clicked()} style={{'color': this.props.theme['primary_text_color'], 'font-size': '11px', height: '100%', 'font-family': this.props.font}} className="fw-bold">{number}</p>
                                </div>
                                <div className="col-3" style={{'padding': '0px 15px 0px 0px' }}>
                                    <p style={{'color': this.props.theme['secondary_text_color'], 'font-size': '10px', height: '100%', 'padding-top':' 1px', 'font-family': this.props.font}} className="text-end">{relativepower}</p>
                                </div>
                            </div>
                        </div>
                    );
                }
            }

            return(
                <AnimatePresence initial={true}>
                    <motion.div key={'slider_button'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                        {number_ui()}
                    </motion.div>
                </AnimatePresence>
            )
        }
        else if(item_id=='3' || item_id=='8'){/* label-id */
            /* {this.render_detail_item('3', {'title':'', 'details':'', 'size':'l'})} */
            var title = 'Author';
            var details = 'e25885';
            var size = 'l';
            var padding = '10px 15px 10px 15px'
            var image_border_radius = '50%'
            var text_align = 'left'
            var title_image = ''
            var word_wrap_value = 'normal'
            var word_wrap_value2 = 'normal'
            var text_image_border_radius = '0px'
            var blur_image = false
            var text_image_size = null
            if(object_data != null){
                title = object_data['title']
                details = object_data['details']
                size = object_data['size']
                padding = object_data['padding'] == null ? '10px 15px 10px 15px' : object_data['padding']
                text_align = object_data['text_align'] == null ? 'left' : object_data['text_align']
                title_image = object_data['title_image'] == null ? '' : object_data['title_image']
                word_wrap_value = this.longest_word_length(object_data['details']) > 53 ? 'break-word' : 'normal'
                word_wrap_value2 = this.longest_word_length(object_data['title']) > 53 ? 'break-word' : 'normal'
                text_image_border_radius = object_data['text_image_border_radius'] != null ? object_data['text_image_border_radius'] : '0px'
                text_image_size = object_data['text_image_size']
            }
            var font_size = ['11px', '9px', 16, 33, '1px 0px 0px 0px', 17];
            if(size == 'l'){
                font_size = ['15px', '12px', 19, 50, '5px 0px 0px 0px', 21];
            }
            if(text_image_size != null){
                font_size[5] = text_image_size
            }
            var image_width = font_size[3]
            if(title == '' || title == null){
                title = '...'
            }
            if(details == ''){
                details = '...'
            }
            const clean_text = this.mask_profane_words(details, false)
            let parts = []
            try{
                parts = clean_text.split(' ');
            }catch(e){

            }
            // const parts = clean_text.split(' ');
            const leading_trailing_spaces = this.extract_leading_trailing_spaces(clean_text)
            const box_shadow = this.props.theme['highlight_text_background'] == true ? '0px 0px 0px 0px '+this.props.theme['card_shadow_color'] : '0px 0px 0px 0px '+this.props.theme['card_shadow_color']
            const footer = object_data != null ? object_data['footer'] : null
            if(item_id == '8'){
                var img = E5EmptyIcon;
                if(object_data != null){
                    img = object_data['image'];
                    if(object_data['border_radius'] != null) image_border_radius = object_data['border_radius'];
                    if(object_data['image_width'] != null){
                        image_width = object_data['image_width'];
                    } 
                    if(object_data['blur_image'] != null) blur_image = object_data['blur_image'];
                }
                
                const text_width = object_data != null && object_data['includes_subtitle_text'] == true ? '70%' : '99%'
                const subtitle = object_data != null && object_data['subtitle'] != null ? object_data['subtitle'] : ''
                const subdetails = object_data != null && object_data['subdetails'] != null ? object_data['subdetails'] : ''

                const stop_propagation_if_required = (e) => {
                    if(object_data != null && object_data['text_click'] != null && object_data['text_click'] != ''){
                        e.stopPropagation()
                    }
                }

                if(footer != null){
                    font_size[3] += 10; 
                    if(image_width == font_size[3]){
                        image_width += 10;
                    }
                }
                return(
                    <div>
                        <AnimatePresence initial={true}>
                            <motion.div key={'image_label'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                                <div style={{'display': 'flex','flex-direction': 'row','padding': '10px 15px 10px 0px','margin':'0px 0px 0px 0px', background: background_color,'border-radius': border_radius, 'box-shadow': box_shadow}}>
                                    <div style={{'display': 'flex','flex-direction': 'row','padding': '0px 0px 0px 5px', width: '99%'}}>
                                        <div>
                                            {this.render_label_id_image(blur_image, img, title, font_size, image_width, image_border_radius, object_data)}
                                        </div>
                                        <div style={{'margin':'0px 0px 0px 10px', width: '99%'}} onClick={() => this.when_detail_eight_clicked(object_data['text_click'], object_data['object'])} onTouchStart={(e) => stop_propagation_if_required(e)} onTouchMove={(e) => stop_propagation_if_required(e)} onPointerDown={(e) => stop_propagation_if_required(e)}>
                                            <div style={{width: '99%', 'display': 'flex','flex-direction': 'row',}}>
                                                <p style={{'font-size': font_size[0],'color': this.props.theme['primary_text_color'],'margin': font_size[4],'font-family': this.props.font,'text-decoration': 'none', height:'auto', 'word-wrap': word_wrap_value2, width: text_width}} onClick={() => this.copy_id_to_clipboard(title)}>{title}</p> 

                                                {/* <p className="text-end" style={{'font-size': '8px','color': this.props.theme['primary_text_color'],'margin': font_size[4],'font-family': this.props.font,'text-decoration': 'none', height:'auto', 'word-wrap': word_wrap_value2}} onClick={() => this.copy_id_to_clipboard(title)}>{subtitle}</p>  */}
                                            </div>
                                            <div style={{width: '99%', 'display': 'flex','flex-direction': 'row'}}>
                                                <p style={{'font-size': font_size[1],'color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': (size == 's' ? 'nowrap':'pre-line') , 'word-wrap': word_wrap_value, width: text_width }} onClick={() => this.copy_id_to_clipboard(details)}>{
                                                    parts.map((part, index) => {
                                                        return <span style={{ color: this.props.theme['secondary_text_color'], 'font-family': font,'text-decoration': 'none', 'white-space': (size == 's' ? 'nowrap':'pre-line'), 'word-wrap': word_wrap_value }} key={index}>{this.mask_word_if_censored(part)}{index == parts.length-1 ? '':' '}</span>;
                                                    })
                                                }</p>
                                                {/* <p className="text-end" style={{'font-size': '8px','color': this.props.theme['secondary_text_color'],'margin': font_size[4],'font-family': this.props.font,'text-decoration': 'none', height:'auto', 'word-wrap': word_wrap_value}} onClick={() => this.copy_id_to_clipboard(title)}>{subdetails}</p>  */}
                                            </div>
                                            {footer && (
                                                <p style={{'font-size': '9px','color': this.props.theme['primary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': word_wrap_value}}>{this.format_text_if_empty_or_null(footer)}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                ) 
            }else{
                return(
                    <div>
                        <AnimatePresence initial={true}>
                            <motion.div key={'text_label'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                                <div style={{'display': 'flex','flex-direction': 'row','padding': padding,'margin':'0px 0px 0px 0px', background: background_color,'border-radius': border_radius, 'box-shadow': box_shadow}}>
                                    <div style={{height:'100%', width:'100%'}}>
                                        <div>
                                            <div style={{'display': 'flex','flex-direction': 'row'}}>
                                                {this.render_text_image(title_image, font_size, text_image_border_radius)}
                                                <p style={{'font-size': font_size[0],'color': this.props.theme['primary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', height:'auto', 'word-wrap': word_wrap_value2,'text-align':text_align, whiteSpace: (size == 's' ? 'nowrap':'pre-line')}} onClick={() => this.copy_id_to_clipboard(title)}>{title}</p>
                                            </div>

                                            <p style={{'font-size': font_size[1],'color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': (size == 's' ? 'nowrap':'pre-line'), 'word-wrap': word_wrap_value, 'text-align':text_align, whiteSpace: 'pre-wrap'}} onClick={() => this.copy_id_to_clipboard(details)}>{
                                                parts.map((part, index) => {
                                                    return <span style={{ color: this.props.theme['secondary_text_color'], 'font-family': this.props.font,'text-decoration': 'none', 'white-space': (size == 's' ? 'nowrap':'pre-line'), 'word-wrap': word_wrap_value }} key={index}>{index == 0 ? leading_trailing_spaces[0]:'' }{this.mask_word_if_censored(part)}{index == parts.length-1 ? leading_trailing_spaces[1]:' '}</span>;
                                                })
                                                }
                                            </p>
                                            {footer && (
                                                <p style={{'font-size': '9px','color': this.props.theme['primary_text_color'],'margin': '1px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': (size == 's' ? 'nowrap':'pre-line'), 'word-wrap': word_wrap_value}}>{this.format_text_if_empty_or_null(footer)}</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                )
            }
        }
        else if(item_id=='4'){/* text */
            /* {this.render_detail_item('4', {'text':'', 'textsize':'', 'font':''})} */
            var font = 'Sans-serif';/* Sans-serif , Times New Roman, ComicSans */
            var textsize = '15px';
            var text = 'some random text';
            var color = this.props.theme['primary_text_color'];
            var word_wrap_value = 'normal'
            var mask_profane_words = true
            var whitespace = 'pre-line'
            if(object_data!=null){
              font = object_data['font'];
              textsize = object_data['textsize'];
              text = object_data['text'];
              word_wrap_value = this.longest_word_length(object_data['text']) > 44 ? 'break-word' : 'normal'
              mask_profane_words = object_data['mask_profane_words'] != null ? object_data['mask_profane_words'] : true;
              if(object_data['whitespace'] != null) whitespace = object_data['whitespace'];
            }

            text = this.format_text_if_empty_or_null(text)
            const parts = mask_profane_words == false ? this.split_text(text) : this.split_text(this.mask_profane_words(text))
            return(
                <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px'}}>
                    <AnimatePresence initial={true}>
                        <motion.div key={'text'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                            <div style={{'padding': '0px 0px 0px 0px','margin': '0px 0px 0px 0px'}} onClick={() => this.copy_id_to_clipboard(text)}>
                                <div style={{width: '100%',background: background_color, 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 2px','padding': '5px 10px 5px 10px','border-radius': '8px' }}>
                                    
                                        <p style={{'font-size': textsize,'color': color,'margin': '5px 0px 5px 0px','font-family': font,'text-decoration': 'none', 'white-space': whitespace, 'word-wrap': word_wrap_value}}>
                                            <Linkify options={this.linkifyOptions} /* options={{target: '_blank'}} */>
                                                {
                                                    parts.map((part, index) => {
                                                        if (check_if_is_link(part) || check_if_is_account_link(part)) {
                                                            return (
                                                                <span key={index} style={{'width': 'fit-content', 'background-color': tag_background_color, 'border-radius': '7px', 'box-shadow': '0px 0px 1px 1px '+tag_shadow, cursor: 'pointer'}} onClick={() => this.when_e5_link_tapped(part, check_if_is_link(part), check_if_is_account_link(part))}>
                                                                    <span style={{'color': this.props.theme['tag_text_color'], 'font-size': '12px', 'padding':' 3px 11px 3px 11px', 'text-align': 'justify', 'font-family': this.props.font}} className="text-center">{part}</span>
                                                                </span>
                                                            );
                                                        }
                                                        return <span style={{ color: color, 'font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': word_wrap_value }} key={index}>{mask_profane_words == false ? part : this.mask_word_if_censored(part)}</span>;
                                                    })
                                                }
                                            </Linkify>
                                        </p>

                                    {/* <p style={{'font-size': textsize,'color': color,'margin': '5px 0px 5px 0px','font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': 'break-word'}} dangerouslySetInnerHTML={{ __html: urlify(this.format_text_if_empty_or_null(text)) }} />
                                    */}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                    
                </div>
            );
        }
        else if(item_id=='5'){/* button */
            /* {this.render_detail_item('5', {'text':'', 'action':''})} */
            var text = 'buy'
            var action = 'none'
            var text_transform = 'capitalize'
            var prevent_default = false
            var opacity = 1.0
            if(object_data!= null){
                text = object_data['text'];
                action = object_data['action']
                prevent_default = object_data['prevent_default'] == null ? false : object_data['prevent_default']
                text_transform = object_data['text_transform'] == null ? 'capitalize' : object_data['text_transform']
                opacity = object_data['opacity'] == null ? 1.0 : object_data['opacity']
            }
            return(
                <div /* onClick={()=> this.when_action_button_clicked(action)} */ style={{'margin':'0px 0px 0px 0px','padding': '0px 3px 0px 3px'}}>
                    <style>{`
                        .button-click {
                            animation: clickAnim 0.2s ease;
                        }
                        @keyframes clickAnim {
                            0%   { transform: scale(1); }
                            50%  { transform: scale(0.95); }
                            100% { transform: scale(1); }
                        }
                    `}</style>
                    <AnimatePresence initial={true}>
                        <motion.div key={'button'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{width:'100%'}}>
                            <button ref={(el) => (this.button = el)} /* className={this.state.animate ? 'button-click' : ''} */ style={{background: this.props.theme['button_color'], 'color': this.props.theme['button_text_color'], 'border-radius': '17px', width:'100%', 'border': 'none','text-decoration': 'none','font-size': '13px','padding':'8px 0px 8px 0px','margin':'0px 0px 0px 0px','box-shadow': '0px 0px 2px 1px '+this.props.theme['card_shadow_color'],'text-transform': text_transform, 'font-family': this.props.font}} onMouseDown={(e) => this.when_any_button_tapped(e, prevent_default, action, opacity)}>
                                {text}
                            </button>
                        </motion.div>
                    </AnimatePresence>
                    
                </div>  
            );
        }
        else if(item_id=='6'){/* chart */
            var default_chart_color = this.props.theme['chart_color'];
            var default_chart_color2 = this.props.theme['chart_color2'].trim();
            var chart_background_color = this.props.theme['chart_background_color'];

            const tooltip_background_color = this.props.theme['messsage_reply_background'];
            const tooltip_text_color = this.props.theme['primary_text_color'];
            const tooltip_text_color_secondary = this.props.theme['secondary_text_color'];
            
            var start_time = object_data != null && object_data['start_time'] != null ? object_data['start_time'] : Date.now() - (1000*60*60*24*7*72)
            var end_time = object_data != null && object_data['end_time'] != null ? object_data['end_time'] : Date.now()
            const scale = object_data != null && object_data['scale'] != null ? object_data['scale'] : 1
            const chart_type = object_data != null && object_data['type'] != null ? object_data['type'] : 'linear'/* 'logarithmic' */
            const y_axis_units = object_data != null && object_data['y_axis_units'] != null ? object_data['y_axis_units'] : ''
            
            const dataPoints = object_data != null && object_data['final_data_points'] != null ? object_data['final_data_points'] : (object_data != null ? 
            this.format_generated_data_points(object_data['dataPoints'], parseInt(start_time), parseInt(end_time)) : 
            this.format_generated_data_points(this.generateDataPoints(23), parseInt(start_time), parseInt(end_time)))

            var label_font_size = 10
            if(object_data != null && object_data['hide_label'] != null){
                if(object_data['hide_label']){
                    label_font_size = 0
                }
            }
            const line_tension = this.props.graph_type == 1 ? 0.95 : 0.3

            const defaultConfig = {
                chartColor: default_chart_color,
                chartColor2: default_chart_color2,
                chartBackgroundColor: chart_background_color,
                gridColor: this.props.theme['line_color'],
                labelFontColor: this.props.theme['primary_text_color'],
                gridLineWidth: 0.3,
                labelFontSize: 10,
                data: dataPoints,
                x_axis_label_count: 4,
                y_axis_label_count: 5,
                display_y_axis_labels: true,
                labelFontSizeX: 10,
                labelFontSizeY: label_font_size,
                line_tension: line_tension
            };

            const getChartData = () => {
                const config = { ...defaultConfig };
                
                // Create gradient for the fill area
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                const gradient = ctx.createLinearGradient(0, 0, this.state.screen_width, 250); // 250 is approximate chart height
                
                // Add color stops: top (1.0 opacity) to bottom (0.6 opacity)
                gradient.addColorStop(0, `${config.chartColor}`); // 100% opacity (FF in hex)
                gradient.addColorStop(0.35, `${config.chartColor}`);
                gradient.addColorStop(1, `${config.chartColor2}`);
                /* 
                    FF = 100% opacity
                    CC = 80% opacity
                    99 = 60% opacity
                    66 = 40% opacity
                    33 = 20% opacity
                    00 = 0% opacity
                */

                return {
                    labels: config.data.map(item => item.x),
                    datasets: [
                        {
                            data: config.data.map(item => item.y),
                            borderColor: config.chartColor,
                            backgroundColor: gradient, //gradient, config.chartColor
                            fill: true,
                            tension: config.line_tension, // Smooth curve
                            borderWidth: 0,
                            pointBackgroundColor: config.chartColor,
                            pointBorderColor: '#ffffff',
                            pointBorderWidth: 0,
                            pointRadius: 0,
                            pointHoverRadius: 0,
                        },
                    ],
                };
            };

            const getChartOptions2 = () => {
                const config = { ...defaultConfig };

                const yValues = config.data.map(item => item.y);
                const dataMin = Math.min(...yValues);
                const dataMax = Math.max(...yValues);

                const topPadding = (dataMax - dataMin) * 0.05;
                const bottomPadding = dataMin == 0 ? (dataMin * 0.05) : (dataMax - dataMin) * 0.05;

                const yMin = dataMin - bottomPadding;
                const yMax = dataMax + topPadding;
                
                return {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        title: { display: false },
                        tooltip: { enabled: false }, // keep disabled — we draw custom
                    },
                    scales: {
                        x: {
                            display: true,
                            grid: {
                                display: true,
                                color: config.gridColor,
                                lineWidth: config.gridLineWidth,
                            },
                            ticks: {
                                maxTicksLimit: config.x_axis_label_count,
                                color: config.labelFontColor,
                                font: { size: config.labelFontSizeX },
                            },
                        },
                        y: {
                            type: chart_type,
                            display: config.display_y_axis_labels,
                            // afterDataLimits: (scale) => {
                            //     const range = scale.max - scale.min;
                            //     scale.max = scale.max + (range * 0.01);
                            // },
                            afterBuildTicks: (scale) => {
                                const yValues = config.data.map(item => item.y);
                                const dataMin = Math.min(...yValues);
                                const dataMax = Math.max(...yValues);
                                const range = dataMax - dataMin;
                                const yMin = dataMin == 0 ? (dataMin * 0.05) : (dataMin < 0 ? dataMin + dataMin * 0.05 : dataMin - dataMin * 0.05)
                                const yMax = dataMax + range * 0.05;
                                const count = config.y_axis_label_count;

                                let tickValues;

                                if(yValues.length == 0){
                                    const step = (100 - 0) / (count - 2);
                                    tickValues = Array.from({ length: count }, (_, i) => 0 + step * i);
                                }
                                else if(yMin == yMax){
                                    const step = (yMax - 0) / (count - 2);
                                    tickValues = Array.from({ length: count }, (_, i) => (yMin * 0.07) + step * i);
                                }
                                else if (yMin >= 0 || yMax <= 0) {
                                    // All one sign — no zero tick needed, just even spacing
                                    const step = (yMax - yMin) / (count - 2);
                                    tickValues = Array.from({ length: count }, (_, i) => yMin + step * i);
                                } else {
                                    // Both signs present — place a tick at exactly 0
                                    const negRange = -yMin;
                                    const posRange = yMax;

                                    // How many ticks fall below zero vs above, proportional to each side's magnitude
                                    let zeroIndex = Math.round((count - 1) * negRange / (negRange + posRange));
                                    zeroIndex = Math.min(Math.max(zeroIndex, 1), count - 2); // keep >=1 tick on each side

                                    // Step must be big enough to cover whichever side needs more room
                                    const step = Math.max(
                                        negRange / zeroIndex,
                                        posRange / (count - 1 - zeroIndex)
                                    );

                                    tickValues = Array.from({ length: count }, (_, i) => (i - zeroIndex) * step);
                                }

                                scale.min = tickValues[0];
                                scale.max = tickValues[tickValues.length - 1];
                                scale.ticks = tickValues.map(v => ({ value: v }));
                            },
                            grid: {
                                display: true,
                                color: config.gridColor,
                                lineWidth: config.gridLineWidth,
                            },
                            ticks: {
                                maxTicksLimit: (yMin >= 0 || yMax <= 0) ? config.y_axis_label_count -1 : config.y_axis_label_count,
                                color: config.labelFontColor,
                                font: { size: config.labelFontSizeY },
                                callback: function(value, index, ticks) {
                                    if (value.toString().includes('.') && parseInt(value * scale) < 1_000_000) {
                                        if((parseInt(value) > 0 && parseInt(value) > 1000) || (parseInt(value) < 0 && parseInt(value) < 1000)){
                                            const split_value = value.toFixed(1).toString().split('.');
                                            return (number_with_commas(split_value[0])+'.'+split_value[1]) + y_axis_units;
                                        }
                                        return ((value * scale).toFixed(4)).toString() + y_axis_units;
                                    }
                                    const parsed_value = isNaN(parseInt(value)) ? 0 : parseInt(value)
                                    const final_value = bigInt(parsed_value).multiply(scale);
                                    if (bigInt(final_value).lesser(bigInt(1_000_000))) {
                                        return number_with_commas(final_value.toString()) + y_axis_units;
                                    } else {
                                        const final_value_length = final_value.toString().length
                                        const mod = (final_value_length % 3) + 3
                                        const main = final_value.toString().slice(0, mod);
                                        const rest = final_value.toString().slice(mod);
                                        const power = rest.length;
                                        return number_with_commas(main) + 'e' + power + y_axis_units;
                                    }
                                }
                            },
                        },
                    },
                    elements: {
                        point: { hoverBackgroundColor: config.chartColor },
                    },
                    interaction: {
                        mode: 'nearest',
                        axis: 'x',
                        intersect: false,
                    },
                };
            };

            const getIndexLabelPlugin = () => {
                const config = { ...defaultConfig };
                
                return {
                    id: 'indexLabels',
                    afterDatasetsDraw: (chart) => {
                        const ctx = chart.ctx;
                        config.data.forEach((item, index) => {
                            if (item.label != null) {
                                const meta = chart.getDatasetMeta(0);
                                const point = meta.data[index];
                                
                                if (point != null) {
                                    ctx.save();
                                    ctx.fillStyle = config.labelFontColor;
                                    ctx.font = `bold ${config.labelFontSize}px Arial`;
                                    ctx.textAlign = 'center';
                                    ctx.textBaseline = 'bottom';
                                    
                                    // Position label above the point
                                    ctx.fillText(item.label, point.x, point.y - 10);
                                    ctx.restore();
                                }
                            }
                        });
                    },
                };
            };

            const getTooltipPlugin = () => {
                const config = { ...defaultConfig };

                return {
                    id: 'touchTooltip',
                    afterEvent: (chart, args) => {
                        const event = args.event;
                        // handle both mouse and touch
                        if (!['mousemove', 'touchstart', 'touchmove', 'mouseout', 'touchend'].includes(event.type)) return;

                        if (['mouseout', 'touchend'].includes(event.type)) {
                            chart._activeTooltipIndex = null;
                            chart.draw();
                            return;
                        }

                        const points = chart.getElementsAtEventForMode(
                            // synthetic event object Chart.js expects
                            { native: event.native || event, x: event.x, y: event.y },
                            'nearest',
                            { intersect: false, axis: 'x' },
                            false
                        );

                        if (points.length > 0) {
                            chart._activeTooltipIndex = points[0].index;
                        } else {
                            chart._activeTooltipIndex = null;
                        }
                        chart.draw(); // redraw to trigger afterDatasetsDraw
                    },

                    afterDatasetsDraw: (chart) => {
                        const index = chart._activeTooltipIndex;
                        if (index == null) return;

                        const ctx = chart.ctx;
                        const meta = chart.getDatasetMeta(0);
                        const point = meta.data[index];
                        if (!point) return;

                        const dataPoint = config.data[index];
                        const chartArea = chart.chartArea;

                        // --- Crosshair vertical line ---
                        ctx.save();
                        ctx.beginPath();
                        ctx.moveTo(point.x, chartArea.top);
                        ctx.lineTo(point.x, chartArea.bottom);
                        ctx.lineWidth = 1;
                        ctx.strokeStyle = config.labelFontColor;
                        ctx.setLineDash([4, 4]);
                        ctx.stroke();
                        ctx.setLineDash([]);

                        // --- Dot on line ---
                        ctx.beginPath();
                        ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
                        ctx.fillStyle = config.chartColor;
                        ctx.fill();
                        ctx.lineWidth = 2;
                        ctx.strokeStyle = tooltip_text_color;
                        ctx.stroke();
                        ctx.restore();

                        // --- Tooltip box ---
                        const padding = 10;
                        const lineHeight = 11;
                        const tooltipWidth = 80;
                        const tooltipHeight = padding * 2 + lineHeight * 2;

                        // Format the Y value (reuse your existing formatting logic)
                        const rawY = dataPoint.y;
                        let formattedY;
                        if (rawY.toString().includes('.') && parseInt(rawY) < 1_000_000) {
                            const fixed_value = rawY.toString().split('.')[1].length > 4 ? (rawY * scale).toFixed(4) : (rawY * scale);
                            if(parseInt(rawY) > 1000){
                                const split_value = fixed_value.toString().split('.');
                                formattedY =  (number_with_commas(split_value[0])+'.'+split_value[1]) + y_axis_units;
                            }else{
                                formattedY = fixed_value.toString() + y_axis_units;
                            }
                        } else {
                            const final_value = bigInt(parseInt(rawY)).multiply(scale);
                            if (bigInt(final_value).lesser(bigInt(1_000_000))) {
                                formattedY = number_with_commas(final_value.toString()) + y_axis_units;
                            } else {
                                const final_value_length = final_value.toString().length
                                const mod = (final_value_length % 3) + 3
                                const main = final_value.toString().slice(0, mod);
                                const rest = final_value.toString().slice(mod);
                                formattedY = number_with_commas(main) + 'e' + rest.length + y_axis_units;
                            }
                        }

                        const labelText = dataPoint.x;   // X axis label (date/time/etc)
                        const valueText = formattedY;

                        // Smart positioning: flip left if near right edge
                        let tooltipX = point.x + 12;
                        if (tooltipX + tooltipWidth > chartArea.right) {
                            tooltipX = point.x - tooltipWidth - 12;
                        }
                        let tooltipY = point.y - tooltipHeight / 2;
                        if (tooltipY < chartArea.top) tooltipY = chartArea.top + 4;
                        if (tooltipY + tooltipHeight > chartArea.bottom) tooltipY = chartArea.bottom - tooltipHeight - 4;

                        // Draw rounded rect background
                        ctx.save();
                        ctx.beginPath();
                        const radius = 8;
                        ctx.moveTo(tooltipX + radius, tooltipY);
                        ctx.lineTo(tooltipX + tooltipWidth - radius, tooltipY);
                        ctx.quadraticCurveTo(tooltipX + tooltipWidth, tooltipY, tooltipX + tooltipWidth, tooltipY + radius);
                        ctx.lineTo(tooltipX + tooltipWidth, tooltipY + tooltipHeight - radius);
                        ctx.quadraticCurveTo(tooltipX + tooltipWidth, tooltipY + tooltipHeight, tooltipX + tooltipWidth - radius, tooltipY + tooltipHeight);
                        ctx.lineTo(tooltipX + radius, tooltipY + tooltipHeight);
                        ctx.quadraticCurveTo(tooltipX, tooltipY + tooltipHeight, tooltipX, tooltipY + tooltipHeight - radius);
                        ctx.lineTo(tooltipX, tooltipY + radius);
                        ctx.quadraticCurveTo(tooltipX, tooltipY, tooltipX + radius, tooltipY);
                        ctx.closePath();
                        ctx.fillStyle = tooltip_background_color;
                        ctx.shadowColor = 'rgba(0,0,0,0.3)';
                        ctx.shadowBlur = 8;
                        ctx.fill();
                        ctx.restore();

                        // Draw label text (secondary color — e.g. date)
                        ctx.save();
                        ctx.fillStyle = tooltip_text_color_secondary;
                        ctx.font = `8px Arial`;
                        ctx.textAlign = 'left';
                        ctx.textBaseline = 'top';
                        ctx.fillText(labelText, tooltipX + padding, tooltipY + padding);
                        ctx.restore();

                        // Draw value text (primary color — e.g. price)
                        ctx.save();
                        ctx.fillStyle = tooltip_text_color;
                        ctx.font = `bold 11px Arial`;
                        ctx.textAlign = 'left';
                        ctx.textBaseline = 'top';
                        ctx.fillText(valueText, tooltipX + padding, tooltipY + padding + lineHeight);
                        ctx.restore();
                    },
                };
            };

            return(
                <div style={{'margin':'10px 0px 0px 0px','padding': '10px 10px 0px 10px', 'background-color': chart_background_color, height:260, 'border-radius': border_radius}}
                onMouseMove={(e) => {
                    if (this.chart?.current) {
                        const nativeEvent = e.nativeEvent;
                        this.chart.current.canvas.dispatchEvent(new MouseEvent('mousemove', nativeEvent));
                    }
                }}
                onMouseLeave={() => {
                    if (this.chart?.current) {
                        this.chart.current.canvas.dispatchEvent(new MouseEvent('mouseout', {}));
                    }
                }}
                onTouchStart={(e) => {
                    if (this.chart?.current) {
                        this.chart.current.canvas.dispatchEvent(new TouchEvent('touchstart', { touches: e.nativeEvent.touches }));
                    }
                }}
                onTouchMove={(e) => {
                    if (this.chart?.current) {
                        this.chart.current.canvas.dispatchEvent(new TouchEvent('touchmove', { touches: e.nativeEvent.touches }));
                    }
                }}
                onTouchEnd={() => {
                    if (this.chart?.current) {
                        this.chart.current.canvas.dispatchEvent(new TouchEvent('touchend', {}));
                    }
                }}
                >
                    <div style={{'padding':'0px 0px 10px 0px', height: 'calc(100% - 1px)', position: 'relative'}}>
                        <Line ref={this.chart} data={getChartData()} options={getChartOptions2()} plugins={[getIndexLabelPlugin(), getTooltipPlugin()]} />
                    </div>
                </div>
            )
        }
        else if(item_id=='7'){/* banner-icon */
            var header = object_data != null ? this.mask_profane_words(object_data['header'], false):'E35'
            var subtitle = object_data != null ? this.mask_profane_words(object_data['subtitle'], false):'ETC'
            var img = object_data != null ? object_data['image']:E5EmptyIcon;
            var width = '180px'
            var height = '180px'
            var border_radius = '14px'
            if(object_data != null && object_data['width_height']!= null){
                width = object_data['width_height']
                height = width;
            }
            if(object_data != null && object_data['height']!= null){
                height = object_data['height']
            }
            if(object_data != null && object_data['border_radius']!= null){
                border_radius = object_data['border_radius']
            }

            return(
                <AnimatePresence initial={true}>
                    <motion.div key={'slider_button'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                        <div style={{height:230, width:'90%','display': 'flex', 'align-items':'center','justify-content':'center','padding':'0px 0px 0px 50px'}}>
                            <img alt="" src={this.get_image_from_file(img)} style={{height: height ,width: width,'border-radius':border_radius}} />

                            <div style={{'margin':'0px 0px 0px 20px'}}> 
                                <p style={{'font-size': '15px','color': this.props.theme['primary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none'}}>{header}</p>
                                <p style={{'font-size': '13px','color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none'}}>{subtitle}</p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
                
            );
        }
        else if(item_id =='9'){/* images-list */
            /* {this.render_detail_item('9', {'images':[], 'pos':0})}*/
            var col = Math.round(this.props.width / 45)
            var rowHeight = 45;
            var items = object_data == null ? [] :object_data['images'];
            var items_pos = object_data == null ? 0 : object_data['pos'];
            var image_height = object_data == null ? 90 : object_data['height'];

            if(items.length == 0) return;
            return (
                <div style={{'margin':'0px 0px 0px 1px','padding': '0px 0px 0px 0px', width: '99%', 'background-color': 'transparent','border-radius': border_radius, height:'auto'}}>
                    <ul style={{'list-style': 'none', 'padding': '0px 0px 1px 0px', 'overflow': 'auto', 'white-space': 'nowrap', 'border-radius': '13px', 'margin':'0px 0px 5px 0px','overflow-y': 'hidden', 'scrollbar-width': 'none'}}>
                        <AnimatePresence initial={true}>
                            {items.map((item, index) => (
                                <motion.li key={'image'+index} initial={{ opacity: 0.7, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0.7, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                                    <li style={{'display': 'inline-block', 'padding': '5px 5px 5px 1px', '-ms-overflow-style': 'none', height:'auto'}} onClick={() => this.when_image_clicked(items, index)}>
                                        <img alt="" src={this.get_image_from_file(item)} style={{width:'auto', height: image_height, 'border-radius': '10px'}} />
                                    </li>
                                </motion.li>
                            ))}
                        </AnimatePresence>
                    </ul>
                </div>
            );
            // return(
            //     <div style={{'margin':'5px 0px 0px 10px'}}>
            //         <ImageList sx={{ width: 'auto', height: 'auto' }} cols={col} rowHeight={rowHeight}>
            //             {items.map((item, index) => (
            //                 <ImageListItem key={item.img}>
            //                     <div style={{}} onClick={() => this.when_image_clicked(items, index)}>
            //                         <img alt="" src={this.get_image_from_file(item)} style={{width:45, height:45, 'border-radius': '50%'}} />
            //                     </div>
            //                 </ImageListItem>
            //             ))}
            //         </ImageList>
            //     </div>
            // ) 
        }
        else if(item_id=='10'){/* text2 */
            /* {this.render_detail_item('10', {'text':'', 'textsize':'', 'font':''})} */
            var font = 'Sans-serif';/* Sans-serif , Times New Roman */
            var textsize = '15px';
            var text = 'some random text';
            var color = this.props.theme['primary_text_color'];
            var word_wrap_value = 'normal'
            if(object_data!=null){
              font = object_data['font'];
              textsize = object_data['textsize'];
              text = this.mask_profane_words(object_data['text'], false);
              word_wrap_value = this.longest_word_length(object_data['text']) > 53 ? 'break-all' : 'normal'
            }

            return(
                <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px'}}>
                    <div style={{'padding': '0px 3px 0px 3px','margin': '0px 0px 0px 0px'}} onClick={() => this.copy_id_to_clipboard(text)}>
                        <p style={{'font-size': textsize,'color': color,'margin': '5px 0px 5px 0px','font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': word_wrap_value}}><Linkify options={this.linkifyOptions} /* options={{target: '_blank'}} */>{this.format_text_if_empty_or_null(text)}</Linkify></p>

                        {/* <p style={{'font-size': textsize,'color': color,'margin': '5px 0px 5px 0px','font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': 'break-word'}} dangerouslySetInnerHTML={{ __html: urlify(this.format_text_if_empty_or_null(text)) }} /> */}
                    </div>
                </div>
            );
        }
        else if(item_id=='11'){/* banner */
            var img = object_data != null ? object_data['image']:E5EmptyIcon;
            var caption = object_data != null ? object_data['caption']:{'text':'E5', 'textsize':'10px', 'font':'Times New Roman'}
            var image_border_radius = '9px'
            return(
                <AnimatePresence initial={true}>
                    <motion.div key={'slider_button'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                        <div style={{width:'90%', margin:'0px 0px 0px 10px'}}>
                            <img alt="" src={this.get_image_from_file(img)} style={{height:'auto' ,width:'90%', 'border-radius': image_border_radius}} />
                            {this.render_detail_item('10', caption)}
                        </div>
                    </motion.div>
                </AnimatePresence>
                
            )
        }
        else if(item_id=='12'){/* image_label */
            /* {this.render_detail_item('12', {'title':'', details:'', image: img, 'size':'s'})} */
            var title = 'Author';
            var details = 'e25885';
            var size = 'l';
            var image_border_radius = '9px'
            var img_size = 45
            if(object_data != null){
                title = object_data['title']
                details = object_data['details']
                size = object_data['size']
            }
            var font_size = ['12px', '10px', 16];
            if(size == 'l'){
                font_size = ['17px', '13px', 19];
            }
            if(title == ''){
                title = '...'
            }
            if(details == ''){
                details = '...'
            }
            var img = E5EmptyIcon;
            if(object_data != null){
                img = object_data['image'];
            }
            if(object_data != null && object_data['img_size'] != null){
                img_size = object_data['img_size']
                if(object_data['border_radius'] != null) image_border_radius = object_data['border_radius']
            }
            return (
                <AnimatePresence initial={true}>
                    <motion.div key={'slider_button'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                        <div style={{'display': 'flex','flex-direction': 'row','padding': '5px 15px 5px 0px','margin':'0px 0px 0px 0px', background: background_color,'border-radius': border_radius}}>
                            <div style={{'display': 'flex','flex-direction': 'row','padding': '0px 0px 0px 5px'}}>
                                <div style={{'margin':'0px 0px 0px 0px'}}>
                                    <img alt="" src={this.get_image_from_file(img)} style={{height:img_size ,width:img_size, 'border-radius': image_border_radius}} />
                                </div>
                                <div style={{'margin':'3px 0px 0px 5px'}}>
                                    <p style={{'font-size': font_size[0],'color': this.props.theme['primary_text_color'],'margin': '5px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', height:'auto', 'word-wrap': 'break-word'}} onClick={() => this.copy_id_to_clipboard(title)}>{title}</p> 
                                    
                                    <p style={{'font-size': font_size[1],'color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': 'break-word' }} onClick={() => this.copy_id_to_clipboard(details)}>{details}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence> 
            ); 
        }
        else if(item_id=='13'){/* markdown preview */
            /* {this.render_detail_item('13', {'source':''})}  */
            var source = object_data == null ? '' : this.process_markdown_source(object_data['source'])
            var padding = '10px 15px 10px 15px'
            var word_wrap_value = this.longest_word_length(source) > 53 ? 'break-word' : 'normal'
            
            const is_expanded = this.state.markdown_expanded;
            const show_toggle = this.state.markdown_needs_toggle;
            const reading_time_seconds = this.reading_time_seconds(source)
            let speak_message = '🗣 Speak Aloud'
            if(this.state.reader_status == 'playing'){
                speak_message = '⏸️ Pause Speaking'
            }
            else if(this.state.reader_status == 'paused'){
                speak_message = '▶ Resume Speaking'
            }
            else if(this.state.reader_status == 'ended'){
                speak_message = '↻ Restart Speaking'
            }
            const reading_time_message = '⏱️ '+this.get_time_diff(reading_time_seconds)+ ' Read' + ' • ' + speak_message

            const createReader = (markdown, { rate = 1, lang = 'en-US' } = {}) => {
                const plain = removeMarkdown(markdown.replace(/```[\s\S]*?```/g, ''));
                const chunks = plain.match(/[^.!?\n]+[.!?]*\s*/g) ?? [plain];
                let cancelled = false;
                const me = this;

                const pickVoice = () => speechSynthesis.getVoices().find(v => v.lang === lang) ?? null;

                return {
                    async play() {
                        cancelled = false;
                        for (const chunk of chunks) {
                            if (cancelled) break;
                            await new Promise((resolve) => {
                                const u = new SpeechSynthesisUtterance(chunk);
                                u.rate = rate;
                                u.lang = lang;
                                u.voice = pickVoice();
                                u.onend = u.onerror = resolve;
                                speechSynthesis.speak(u);
                            });
                        }
                        cancelled = true;
                        speechSynthesis.cancel()
                        me.setState({reader_status: 'ended'})
                    },
                    pause: () => speechSynthesis.pause(),
                    resume: () => speechSynthesis.resume(),
                    stop() {
                        cancelled = true;
                        speechSynthesis.cancel();
                    },
                };
            }
            let reader = createReader(source, { rate: 1.1 });
            
            const start_or_stop_reading = () => {
                if(this.state.reader_status == null){
                    reader.play()
                    this.setState({reader_status: 'playing'})
                }
                else if(this.state.reader_status == 'playing'){
                    reader.pause()
                    this.setState({reader_status: 'paused'})
                }
                else if(this.state.reader_status == 'paused'){
                    reader.resume()
                    this.setState({reader_status: 'playing'})
                }
                else if(this.state.reader_status == 'ended'){
                    reader = createReader(source, { rate: 1.1 });
                    reader.play()
                    this.setState({reader_status: 'playing'})
                }
            }
            return(
                <div style={{padding:'5px 10px 5px 10px', width:'100%', 'border-radius': border_radius, 'background-color':this.props.theme['view_group_card_item_background']}}>
                    <div onClick={() => start_or_stop_reading()}>
                        {this.render_detail_item('10', {'text':reading_time_message, 'textsize':'10px', 'font':this.props.font})}
                    </div>
                    <div style={{ position: 'relative' }}>
                        <div ref={this.markdown_content_ref} style={{ maxHeight: is_expanded ? 'none' : this.markdown_collapsed_height + 'px', overflow: 'hidden', wordWrap: word_wrap_value, }}>
                            <Markdown components={this.markdown_components}>{source}</Markdown>
                        </div>

                        {!is_expanded && show_toggle && (
                            <div style={{
                                position: 'absolute',
                                bottom: 0, left: 0, right: 0,
                                height: '50px',
                                background: `linear-gradient(to bottom, transparent, ${this.props.theme['view_group_card_item_background']})`,
                                pointerEvents: 'none',
                            }} />
                        )}
                    </div>

                    {show_toggle && (
                        <div
                            onClick={this.toggle_markdown_expanded}
                            style={{
                                cursor: 'pointer',
                                color: this.props.theme['secondary_text_color'],
                                fontSize: '13px',
                                fontWeight: 'bold',
                                textAlign: 'center',
                                marginTop: '4px',
                            }}
                        >
                            {is_expanded ? '▬▬ ▬▬ ▬▬' : '• • •'}
                        </div>
                    )}
                </div>
            )
        }
        else if(item_id=='14'){/* coin item */
            var border_radius = '7px';
            var title = 'Author';
            var details = 'e25885';
            var size = 'l';
            var img_size = 45
            if(object_data != null){
                title = object_data['title']
                details = object_data['details']
                size = object_data['size']
            }
            var font_size = ['12px', '10px', 16];
            if(size == 'l'){
                font_size = ['17px', '13px', 19];
            }
            if(title == ''){
                title = '...'
            }
            if(details == ''){
                details = '...'
            }
            var img = E5EmptyIcon;
            if(object_data != null){
                img = object_data['image'];
            }
            if(object_data != null && object_data['img_size'] != null){
                img_size = object_data['img_size']
            }
            return (
                <AnimatePresence initial={true}>
                    <motion.div key={'slider_button'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                        <div style={{'display': 'flex','flex-direction': 'row','padding': '5px 15px 5px 0px','margin':'0px 0px 0px 0px', background: background_color,'border-radius': border_radius}}>
                            <div style={{'display': 'flex','flex-direction': 'row','padding': '0px 0px 0px 5px'}}>
                                <div style={{'margin':'0px 0px 0px 0px'}}>
                                    <img alt="" src={this.get_image_from_file(img)} style={{height:img_size ,width:img_size, 'border-radius':'6px'}} />
                                </div>
                                <div style={{'margin':'0px 0px 0px 5px'}}>
                                    <p style={{'font-size': font_size[0],'color': this.props.theme['primary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', height:'auto', 'word-wrap': 'break-word'}}>{title}</p> 
                                    
                                    <p style={{'font-size': font_size[1],'color': this.props.theme['secondary_text_color'],'margin': '0px 0px 0px 0px','font-family': this.props.font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': 'break-word' }}>{details}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
                
            );
        }
        else if(item_id=='15'){/* rating */
            var rating = object_data == null ? 5.0 : object_data['rating']
            var rating_total = object_data == null ? 10.0 : object_data['rating_total']
            var message = object_data == null ? null : object_data['message']
            var percentage = this.props.rating_denomination == 'percentage' ? Math.floor((rating/rating_total) * 100)+'%' : rating
            if(rating_total == 10.0){
                rating = (rating/rating_total) * 5
            }
            return(
                <div style={{ width: '100%', display: 'flex', alignItems: 'center', 'margin': '0px 0px 0px 0px' }}>
                    <Rating 
                        initialRating={rating}
                        step={1}
                        fractions={10}
                        stop={5}
                        emptySymbol={<FaStar color={this.props.theme['bar_background_color']} size={20} />}
                        fullSymbol={<FaStar color={this.props.theme['bar_color']} size={20} />}
                        readonly={true}
                    />
                    {rating > 0 && (
                        <p style={{ 'margin': '4px 0px 0px 7px', color: this.props.theme['primary_text_color'], 'font-family': this.props.font, 'font-size': '14px' }} className="fw-bold">{percentage}</p>
                    )}
                    {message && (
                        <p style={{ 'margin': '4px 0px 0px 7px', color: this.props.theme['secondary_text_color'], 'font-family': this.props.font, 'font-size': '14px' }}> • {message}</p>
                    )}
                </div>
            )
        }
        else if(item_id=='16'){/* line with message */
            var message = object_data == null ? 'e' : object_data['message']
            return(
                <div style={{ display: 'flex', alignItems: 'center', 'margin': '2px 20px 2px 20px' }}>
                    <div style={{ flex: 1, height: '1px', backgroundColor: this.props.theme['line_color'] }} />
                    <span style={{ margin: '0 1px', color:this.props.theme['primary_text_color'], 'font-size':'10px', 'translate': '0px -1px' }}>{message}</span>
                    <div style={{ flex: 1, height: '1px', backgroundColor: this.props.theme['line_color'] }} />
                </div>
            )
        }
        else if(item_id=='17'){/* image button */
            const src = object_data == null ? empty_image : object_data['src']
            const style = object_data == null ? {height: 35, width: 'auto'} : object_data['style']
            return(
                <div>
                    <AnimatePresence initial={true}>
                        <motion.div key={'image_button'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                            <img alt="" src={src} style={style} />
                        </motion.div>
                    </AnimatePresence>
                </div>
            )
        }
        else if(item_id=='18'){/* image_text */
            /* {this.render_detail_item('18', {'text':'', 'textsize':'', 'font':'', 'image':image, 'image_size':16, 'border_radius':'0px'})} */
            var font = 'Sans-serif';/* Sans-serif , Times New Roman, ComicSans */
            var textsize = '15px';
            var text = 'some random text';
            var color = this.props.theme['primary_text_color'];
            var word_wrap_value = 'normal'
            var mask_profane_words = true
            var img = E5EmptyIcon;
            var image_size = 16;
            var image_border_radius = '0px'
            if(object_data!=null){
              font = object_data['font'];
              textsize = object_data['textsize'];
              text = object_data['text'];
              word_wrap_value = this.longest_word_length(object_data['text']) > 44 ? 'break-word' : 'normal'
              mask_profane_words = object_data['mask_profane_words'] != null ? object_data['mask_profane_words'] : true;
              img = object_data['image'];
              image_size = object_data['image_size'] || 16;
              if(object_data['border_radius'] != null) image_border_radius = object_data['border_radius'];
            }

            text = this.format_text_if_empty_or_null(text)
            const parts = mask_profane_words == false ? this.split_text(text) : this.split_text(this.mask_profane_words(text))
            return(
                <div style={{'margin':'0px 0px 0px 0px','padding': '0px 0px 0px 0px'}}>
                    <AnimatePresence initial={true}>
                        <motion.div key={'text'} initial={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} animate={{ opacity: 1, scale:1, filter: "blur(0px)" }} exit={{ opacity: 0, scale:0.95, filter: "blur(0px)" }} transition={{ duration: 0.3 }} onClick={() => this.vibrate_device()} whileTap={{ scale: 0.9, filter: "blur(1px)", transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] } }} style={{}}>
                            <div style={{'padding': '0px 0px 0px 0px','margin': '0px 0px 0px 0px'}}>
                                <div style={{width: '100%',background: background_color, 'box-shadow': '0px 0px 0px 0px '+this.props.theme['card_shadow_color'],'margin': '0px 0px 0px 2px','padding': '5px 10px 5px 10px','border-radius': '8px' }}>
                                    <div style={{'display': 'flex','flex-direction': 'row', 'align-items': 'center','padding': '0px 0px 0px 0px', width: '99%'}}>
                                        <img src={this.get_image_from_file(img)} key={''} alt={''} style={{height:image_size ,width:'auto', 'border-radius': image_border_radius}}/>

                                        <p style={{'font-size': textsize,'color': color,'margin': '5px 0px 5px 5px','font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': word_wrap_value}}>
                                            <Linkify options={this.linkifyOptions} /* options={{target: '_blank'}} */>
                                                {
                                                    parts.map((part, index) => {
                                                        if (check_if_is_link(part) || check_if_is_account_link(part)) {
                                                            return (
                                                                <span key={index} style={{'width': 'fit-content', 'background-color': tag_background_color, 'border-radius': '7px', 'box-shadow': '0px 0px 1px 1px '+tag_shadow, cursor: 'pointer'}} onClick={() => this.when_e5_link_tapped(part, check_if_is_link(part), check_if_is_account_link(part))}>
                                                                    <span style={{'color': this.props.theme['tag_text_color'], 'font-size': '12px', 'padding':' 3px 11px 3px 11px', 'text-align': 'justify', 'font-family': this.props.font}} className="text-center">{part}</span>
                                                                </span>
                                                            );
                                                        }
                                                        return <span style={{ color: color, 'font-family': font,'text-decoration': 'none', 'white-space': 'pre-line', 'word-wrap': word_wrap_value }} key={index}>{mask_profane_words == false ? part : this.mask_word_if_censored(part)}</span>;
                                                    })
                                                }
                                            </Linkify>
                                        </p>
                                    </div>

                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                    
                </div>
            );
        }
    }

    vibrate_device(){
        if ('vibrate' in navigator) {
            navigator.vibrate(45);
        }
    }

    when_number_relativepower_clicked(){
        this.setState({number_line_switch: !this.state.number_line_switch})
    }

    extract_leading_trailing_spaces(clean_text){
        if(clean_text == null) return ['', ''];
        const letters = clean_text.split('')
        const leading_trailing_spaces = ['', '']
        
        var letter_hit = false
        letters.forEach(letter => {
            if(letter == ' ' && letter_hit == false){
                leading_trailing_spaces[0] = leading_trailing_spaces[0]+' '
            }
            else if(letter != ' ' && letter_hit == false){
                letter_hit = true
            }
        });
        letter_hit = false;
        letters.reverse().forEach(letter => {
            if(letter == ' ' && letter_hit == false){
                leading_trailing_spaces[1] = leading_trailing_spaces[1]+' '
            }
            else if(letter != ' ' && letter_hit == false){
                letter_hit = true
            }
        });
        return leading_trailing_spaces
    }

    process_markdown_source(markdown){
        const regex = /\[.*?\]\((https?:\/\/[^\s)]+\.(?:mp3|wav|ogg|flac|mp4|webm|mov|avi|mkv))\)/gi;
        const matches = [...markdown.matchAll(regex)].map(m => m[1]);
        var return_value = markdown.slice()
        matches.forEach(match => {
            return_value = return_value.replace(match, '')
        });
        return return_value
    }

    update_chart_plugins(object_data){
        var start_time = object_data != null && object_data['start_time'] != null ? object_data['start_time'] : Date.now() - (1000*60*60*24*7*72)
        var end_time = object_data != null && object_data['end_time'] != null ? object_data['end_time'] : Date.now()

        const dataPoints = object_data != null && object_data['final_data_points'] != null ? object_data['final_data_points'] : (object_data != null ? 
            this.format_generated_data_points(object_data['dataPoints'], parseInt(start_time), parseInt(end_time)) : 
            this.format_generated_data_points(this.generateDataPoints(23), parseInt(start_time), parseInt(end_time)));

        const scale = object_data != null && object_data['scale'] != null ? object_data['scale'] : 1
        const y_axis_units = object_data != null && object_data['y_axis_units'] != null ? object_data['y_axis_units'] : ''

        const defaultConfig = {
            gridColor: this.props.theme['line_color'],
            labelFontColor: this.props.theme['primary_text_color'],
            gridLineWidth: 0.3,
            labelFontSize: 10,
            data: dataPoints,
            x_axis_label_count: 4,
            y_axis_label_count: 3,
            display_y_axis_labels: true,
            labelFontSizeX: 10,
        };

        const getIndexLabelPlugin = () => {
            const config = { ...defaultConfig };
            
            return {
                id: 'indexLabels',
                afterDatasetsDraw: (chart) => {
                    const ctx = chart.ctx;
                    config.data.forEach((item, index) => {
                        if (item.label != null) {
                            const meta = chart.getDatasetMeta(0);
                            const point = meta.data[index];
                            
                            if (point != null) {
                                ctx.save();
                                ctx.fillStyle = config.labelFontColor;
                                ctx.font = `bold ${config.labelFontSize}px Arial`;
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'bottom';
                                
                                // Position label above the point
                                ctx.fillText(item.label, point.x, point.y - 10);
                                ctx.restore();
                            }
                        }
                    });
                },
            };
        };

        const tooltip_background_color = this.props.theme['messsage_reply_background'];
        const tooltip_text_color = this.props.theme['primary_text_color'];
        const tooltip_text_color_secondary = this.props.theme['secondary_text_color'];

        const getTooltipPlugin = () => {
            const config = { ...defaultConfig };

            return {
                id: 'touchTooltip',
                afterEvent: (chart, args) => {
                    const event = args.event;
                    // handle both mouse and touch
                    if (!['mousemove', 'touchstart', 'touchmove', 'mouseout', 'touchend'].includes(event.type)) return;

                    if (['mouseout', 'touchend'].includes(event.type)) {
                        chart._activeTooltipIndex = null;
                        chart.draw();
                        return;
                    }

                    const points = chart.getElementsAtEventForMode(
                        // synthetic event object Chart.js expects
                        { native: event.native || event, x: event.x, y: event.y },
                        'nearest',
                        { intersect: false, axis: 'x' },
                        false
                    );

                    if (points.length > 0) {
                        chart._activeTooltipIndex = points[0].index;
                    } else {
                        chart._activeTooltipIndex = null;
                    }
                    chart.draw(); // redraw to trigger afterDatasetsDraw
                },

                afterDatasetsDraw: (chart) => {
                    const index = chart._activeTooltipIndex;
                    if (index == null) return;

                    const ctx = chart.ctx;
                    const meta = chart.getDatasetMeta(0);
                    const point = meta.data[index];
                    if (!point) return;

                    const dataPoint = config.data[index];
                    const chartArea = chart.chartArea;

                    // --- Crosshair vertical line ---
                    ctx.save();
                    ctx.beginPath();
                    ctx.moveTo(point.x, chartArea.top);
                    ctx.lineTo(point.x, chartArea.bottom);
                    ctx.lineWidth = 1;
                    ctx.strokeStyle = config.chartColor;
                    ctx.setLineDash([4, 4]);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    // --- Dot on line ---
                    ctx.beginPath();
                    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
                    ctx.fillStyle = config.chartColor;
                    ctx.fill();
                    ctx.lineWidth = 2;
                    ctx.strokeStyle = tooltip_text_color;
                    ctx.stroke();
                    ctx.restore();

                    // --- Tooltip box ---
                    const padding = 10;
                    const lineHeight = 11;
                    const tooltipWidth = 80;
                    const tooltipHeight = padding * 2 + lineHeight * 2;

                    // Format the Y value (reuse your existing formatting logic)
                    const rawY = dataPoint.y;
                    let formattedY;
                    if (rawY.toString().includes('.') && parseInt(rawY) < 1_000_000) {
                        const fixed_value = rawY.toString().split('.')[1].length > 4 ? (rawY * scale).toFixed(4) : (rawY * scale);
                        if(parseInt(rawY) > 1000){
                            const split_value = fixed_value.toString().split('.');
                            formattedY =  (number_with_commas(split_value[0])+'.'+split_value[1]) + y_axis_units;
                        }else{
                            formattedY = fixed_value.toString() + y_axis_units;
                        }
                    } else {
                        const final_value = bigInt(parseInt(rawY)).multiply(scale);
                        if (bigInt(final_value).lesser(bigInt(1_000_000))) {
                            formattedY = number_with_commas(final_value.toString()) + y_axis_units;
                        } else {
                            const final_value_length = final_value.toString().length
                            const mod = (final_value_length % 3) + 3
                            const main = final_value.toString().slice(0, mod);
                            const rest = final_value.toString().slice(mod);
                            formattedY = number_with_commas(main) + 'e' + rest.length + y_axis_units;
                        }
                    }

                    const labelText = dataPoint.x;   // X axis label (date/time/etc)
                    const valueText = formattedY;

                    // Smart positioning: flip left if near right edge
                    let tooltipX = point.x + 12;
                    if (tooltipX + tooltipWidth > chartArea.right) {
                        tooltipX = point.x - tooltipWidth - 12;
                    }
                    let tooltipY = point.y - tooltipHeight / 2;
                    if (tooltipY < chartArea.top) tooltipY = chartArea.top + 4;
                    if (tooltipY + tooltipHeight > chartArea.bottom) tooltipY = chartArea.bottom - tooltipHeight - 4;

                    // Draw rounded rect background
                    ctx.save();
                    ctx.beginPath();
                    const radius = 8;
                    ctx.moveTo(tooltipX + radius, tooltipY);
                    ctx.lineTo(tooltipX + tooltipWidth - radius, tooltipY);
                    ctx.quadraticCurveTo(tooltipX + tooltipWidth, tooltipY, tooltipX + tooltipWidth, tooltipY + radius);
                    ctx.lineTo(tooltipX + tooltipWidth, tooltipY + tooltipHeight - radius);
                    ctx.quadraticCurveTo(tooltipX + tooltipWidth, tooltipY + tooltipHeight, tooltipX + tooltipWidth - radius, tooltipY + tooltipHeight);
                    ctx.lineTo(tooltipX + radius, tooltipY + tooltipHeight);
                    ctx.quadraticCurveTo(tooltipX, tooltipY + tooltipHeight, tooltipX, tooltipY + tooltipHeight - radius);
                    ctx.lineTo(tooltipX, tooltipY + radius);
                    ctx.quadraticCurveTo(tooltipX, tooltipY, tooltipX + radius, tooltipY);
                    ctx.closePath();
                    ctx.fillStyle = tooltip_background_color;
                    ctx.shadowColor = 'rgba(0,0,0,0.3)';
                    ctx.shadowBlur = 8;
                    ctx.fill();
                    ctx.restore();

                    // Draw label text (secondary color — e.g. date)
                    ctx.save();
                    ctx.fillStyle = tooltip_text_color_secondary;
                    ctx.font = `8px Arial`;
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'top';
                    ctx.fillText(labelText, tooltipX + padding, tooltipY + padding);
                    ctx.restore();

                    // Draw value text (primary color — e.g. price)
                    ctx.save();
                    ctx.fillStyle = tooltip_text_color;
                    ctx.font = `bold 11px Arial`;
                    ctx.textAlign = 'left';
                    ctx.textBaseline = 'top';
                    ctx.fillText(valueText, tooltipX + padding, tooltipY + padding + lineHeight);
                    ctx.restore();
                },
            };
        };

        this.chart.current.config.plugins.splice(0, 2)
        this.chart.current.config.plugins.push(getIndexLabelPlugin(), getTooltipPlugin())
        this.chart.current.update();
    }

    render_label_id_image(blur_image, img, title, font_size, image_width, image_border_radius, object_data){
        const stop_propagation_if_required = (e) => {
            if(object_data['image_click'] != null && object_data['image_click'] != ''){
                e.stopPropagation()
            }
        }
        if(blur_image == true){
            return(
                <div onTouchStart={(e) => stop_propagation_if_required(e)} onTouchMove={(e) => stop_propagation_if_required(e)} onPointerDown={(e) => stop_propagation_if_required(e)}>
                    <img src={this.get_image_from_file(img)} key={title} alt={title} style={{height:font_size[3] ,width:image_width, 'border-radius': image_border_radius, 'filter': 'blur(3px)', '-webkit-filter': 'blur(3px)'}} onClick={() => this.when_detail_eight_clicked(object_data['image_click'], object_data['object'])}/>
                </div>
            )
        }else{
            return(
                <div onTouchStart={(e) => stop_propagation_if_required(e)} onTouchMove={(e) => stop_propagation_if_required(e)} onPointerDown={(e) => stop_propagation_if_required(e)}>
                    <img src={this.get_image_from_file(img)} key={title} alt={title} style={{height:font_size[3] ,width:image_width, 'border-radius': image_border_radius}} onClick={() => this.when_detail_eight_clicked(object_data['image_click'], object_data['object'])}/>
                </div>
            )
        }
    }

    split_text(text){
        if(text == null) return []
        return text.match(/\s+|\S+/g) || []
        // var final_string = []
        // split.forEach((word, index) => {
        //     final_string.push(word)
        //     if(split.length-1 != index){
        //         final_string.push(' ')
        //     }
        // });
        // return final_string
    }

    when_detail_eight_clicked(id, object){
        if(id == 'when_audio_image_clicked'){
            this.props.when_audio_image_clicked(object)
        }
        else if(id == 'when_audio_text_clicked'){
            this.props.when_audio_text_clicked(object)
        }
        else if(id == 'when_video_image_clicked'){
            this.props.when_video_image_clicked(object)
        }
        else if(id == 'when_video_text_clicked'){
            this.props.when_video_text_clicked(object)
        }
    }

    process_source(source){
        if(source == null) return;
        const parts = this.mask_profane_words(source).split(' ');
        var final_string = ''
        parts.forEach((word, index) => {
            final_string = final_string + this.mask_word_if_censored(word) + (index == parts.length-1 ? '':' ')
        });
        return final_string
    }

    mask_profane_words(string, mask_leet_speek){
        if(string == null) return;
        var result_string = string
        var all_censored_phrases = this.props.censored_keyword_phrases == null ? [] : this.props.censored_keyword_phrases
        // var leetspeek = result_string.match(/\b[a-zA-Z]*[0-9@!$%^&*()_\-+=?/\\#.,';:"`~|<>]+[a-zA-Z]*\b/g) || []
        // leetspeek.forEach(phrase => {
        //     if(mask_leet_speek != false && isNaN(phrase)){
        //         result_string = result_string.replace(phrase, phrase[0] + '?'.repeat(phrase.length - 1))
        //     }
        // });
        all_censored_phrases.forEach(phrase_ => {
            const phrase = phrase_
            if(result_string.includes(phrase) && phrase.includes(' ')){
                result_string = result_string.replace(phrase, phrase[0] + '?'.repeat(phrase.length - 1))
            }
        });
        return result_string
    }

    mask_word_if_censored(word){
        if(word == null) return word
        var all_censored_phrases = this.props.censored_keyword_phrases == null ? [] : this.props.censored_keyword_phrases
        const specific_word = word.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '')
        if(all_censored_phrases.includes(specific_word) || words.includes(specific_word)){
            if (word == null || word.length <= 1) return word; // nothing to mask
            return word[0] + '?'.repeat(word.length - 1);
        }else{
            return word
        }
    }

    when_e5_link_tapped(id, is_link, is_account_link){
        if(is_link == true) this.props.when_e5_link_tapped(parseInt(id.replace('e',''), 10));
        else if(is_account_link == true) this.props.show_account_details(id.replace('@',''))
    }

    mask_item_if_enabled(masked, item){
        if(masked == true){
            if (item == null || item.length <= 1) return item; // nothing to mask
            return item[0] + '*'.repeat(item.length - 1);
        }else{
            return this.mask_word_if_censored(item)
        }
    }

    render_text_image(title_image, font_size, text_image_border_radius, reverse=false){
        if(title_image != null && title_image != ''){
            if(reverse == true){
                return(
                    <div style={{'display': 'flex','flex-direction': 'row', 'padding':'1px 0px 0px 0px'}}>
                        <div style={{width:2}}/>
                        <img src={this.get_image_from_file(title_image)} alt={title_image} style={{height:font_size[5],width:font_size[5], 'border-radius':text_image_border_radius}}/>
                    </div>
                )
            }
            const translate = font_size[5] == 12 ? '0px 2px' : '0px 0px';
            return(
                <div style={{'display': 'flex','flex-direction': 'row', 'padding':'1px 0px 0px 0px'}}>
                    <img src={this.get_image_from_file(title_image)} alt={title_image} style={{height:font_size[5],width:font_size[5], 'border-radius':text_image_border_radius, translate:translate}}/>
                    <div style={{width:2}}/>
                </div>
            )
        }
    }

    when_any_button_tapped(e, prevent_default, action, opacity){
        if(opacity != 1.0){
            return;
        }
        if(prevent_default){
            e.preventDefault()
            console.log('prevented default!')
        }

        // this.setState({ animate: true }, () => {
        //     setTimeout(() => this.setState({ animate: false }), 200); // match animation duration
        // });
        setTimeout(() => this.when_action_button_clicked(action), 400);
        
    }

    get_tag_color(tag, selected_tags, tag_background_color){
        if(selected_tags.includes(tag)){
            return 'black'
        }
        return tag_background_color
    }

    get_tag_text_color(tag, selected_tags, tag_background_color){
        if(selected_tags.includes(tag)){
            return 'white'
        }
        return tag_background_color
    }

    copy_id_to_clipboard(text){
        let me = this;
        if(Date.now() - this.last_all_click_time < 200){
            //double tap
            // me.copy_id_to_clipboard(item['id'])
            // navigator.clipboard.writeText(text)
            clearTimeout(this.all_timeout);
        }else{
            this.all_timeout = setTimeout(function() {
                clearTimeout(this.all_timeout);
                // single tap
                
            }, 200);
        }
        this.last_all_click_time = Date.now();
        // navigator.clipboard.writeText(text)
    }

    longest_word_length(text) {
        if(text == null) {
            return 0
        }
        return text.toString()
            .split(/\s+/) // Split by whitespace (handles multiple spaces & newlines)
            .reduce((maxLength, word) => Math.max(maxLength, word.length), 0);
    }

    format_text_if_empty_or_null(text){
        if(text == '' || text == null){
            return '...';
        }else{
            return text;
        }
    }

    /* generates points in an array for showing in the canvas object */
    generateDataPoints(noOfDps) {
      var xVal = 1, yVal = 100;
      var dps = [];
      for(var i = 0; i < noOfDps; i++) {
        yVal = yVal +  Math.round(5 + Math.random() *(-5-5));
        if(i%7 == 0 && i != 0){
            dps.push({x: xVal,y: yVal, indexLabel: ""+yVal});//
        }else{
            dps.push({x: xVal,y: yVal});//
        }
        xVal++;
      }
          // yVal = yVal +  Math.round(5 + Math.random() *(-5-5));
          // dps.push({x: 101, y: yVal,  indexLabel: "900e3"});
      return dps;
    }

    /* generates points in an array for showing in the canvas object */
    format_generated_data_points(dps, start_time, end_time) {
        const new_dps = []
        const diffMs = end_time - start_time
        const time_chunk_period = diffMs / (dps.length - 1)
        dps.forEach((dp, index) => {
            const period_of_x = start_time + (dp.x * time_chunk_period)
            const final_x = this.formatTimestamp(period_of_x, diffMs)
            const transaction_text = dp['indexLabel'] == null ? 'transactions' : dp['indexLabel'].replace('transactions', (this.props.transactions_text == null ? 'transactions': this.props.transactions_text))
            const new_label = dp['indexLabel'] == null ? null : transaction_text
            
            if(this.props.graph_type == 2){
                if(index % 3 == 0 || new_label != null){
                    new_dps.push({x: final_x, y: dp.y, label: new_label})
                }
            }else{
                new_dps.push({x: final_x, y: dp.y, label: new_label})
            }
        });
        return new_dps
    }

    formatTimestamp(timestamp, diffMs) {
        const date = new Date(timestamp);
        const oneDay = 24 * 60 * 60 * 1000;
        const oneWeek = 604_800_000;
        const oneYear = 31_556_952_000; // rough (ignores leap years)

        if (diffMs < oneDay) {
            // Less than a day → show hours + minutes
            return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        } 
        else if (diffMs < oneWeek) {
            // Less than a week → show weekday + hour
            return date.toLocaleDateString([], { weekday: "short" }) + " " +
                date.toLocaleTimeString([], { hour: "2-digit" });
        } 
        else if (diffMs < oneYear) {
            // Less than a year → show month + day
            return date.toLocaleDateString([], { month: "short", day: "numeric" });
        } 
        else if (diffMs < oneYear * 2) {
            // About a year → show month + year
            return date.toLocaleDateString([], { month: "short", year: "numeric" });
        } 
        else {
            // Multiple years → just show year
            return date.getFullYear().toString();
        }
    }

    when_action_button_clicked(action_id){
        if(action_id == 'send_receive_ether'){
            this.props.open_send_receive_ether_bottomsheet()
        }
        else if(action_id == 'copy_to_clipboard'){
            this.props.copy_to_clipboard()
        }
        else if(action_id == 'send_ether'){
            this.props.when_send_ether_button_tapped()
        }
        else if(action_id == 'set_receiver_address'){
            this.props.when_set_receiver_address_button_tapped()
        }
        else if(action_id == 'confirm_send_ether'){
            this.props.when_send_ether_confirmation_received()
        }
        else if(action_id == 'when_add_word_button_tapped'){
            this.props.when_add_word_button_tapped()
        }
        else if(action_id == 'when_set_wallet_button_tapped'){
            this.props.when_set_wallet_button_tapped()
        }
        else if(action_id == 'open_wiki'){
            this.props.open_wiki()
        }
        else if(action_id == 'add_indexing_tag'){
            this.props.add_indexing_tag_for_new_job()
        }
        else if(action_id == 'when_add_text_button_tapped'){
            this.props.when_add_text_button_tapped()
        }
    }

    when_tag_item_clicked(tag, pos, action_id){
        if(action_id == 'when_number_picker_power_tapped'){
            this.props.when_number_picker_power_tapped(tag, pos)
        }
        else if(action_id == 'delete_entered_seed_word'){
            this.props.delete_entered_seed_word(tag, pos)
        }
        else if(action_id == 'delete_entered_tag_word'){
            this.props.delete_entered_tag(tag, pos)
        }
        else if(action_id == 'delete_added_tag'){
            this.props.delete_added_tag(tag, pos)
        }
        else if(action_id == 'select_deselect_tag'){
            const me = this;
            if(Date.now() - this.last_all_click_time < 200){
                //double tap
                me.props.select_deselect_tag(tag, 3500)
                clearTimeout(this.all_timeout);
            }else{
                this.all_timeout = setTimeout(function() {
                    clearTimeout(this.all_timeout);
                    // single tap
                    me.props.select_deselect_tag(tag, 0)
                }, 200);
            }
            this.last_all_click_time = Date.now();
        }
        else if(action_id == 'when_contract_exchange_tapped'){
            this.props.when_contract_exchange_tapped(tag, pos, this.props.object)
        }
        else if(action_id == 'when_view_account_exchange_tapped'){
            this.props.when_view_account_exchange_tapped(tag, pos)
        }
        else if(action_id == 'when_city_selected'){
            this.props.when_city_selected(tag, pos)
        }
        else if(action_id == 'when_language_selected'){
            this.props.when_language_selected(tag, pos)
        }
        else if(action_id == 'when_dialer_country_selected'){
            this.props.when_dialer_country_selected(tag, pos)
        }
        else if(action_id == 'when_dialer_included_country_selected'){
            this.props.when_dialer_included_country_selected(tag, pos)
        }
        else if(action_id == 'when_dialer_dark_emblem_country_selected'){
            this.props.when_dialer_dark_emblem_country_selected(tag, pos)
        }
        else if(action_id == 'when_add_translation_language_tapped'){
            this.props.when_add_translation_language_tapped(tag, pos)
        }
        else if(action_id == 'when_spend_country_selected'){
            this.props.when_spend_country_selected(tag, pos)
        }
        else if(action_id == 'when_spend_included_country_selected'){
            this.props.when_spend_included_country_selected(tag, pos)
        }
        else if(action_id == 'when_typed_moderator_country_selected'){
            this.props.when_typed_moderator_country_selected(tag, pos)
        }
        else if(action_id == 'when_obligation_country_selected'){
            this.props.when_obligation_country_selected(tag, pos)
        }
        else if(action_id == 'when_language_selected'){
            this.props.when_language_selected(tag, pos)
        }
    }

    when_image_clicked(items, index){
        try{
            this.props.show_images(items, index)
        }catch(e){

        }
        
    }

    handleLinkClick = (url, e) => {
        e.preventDefault(); // stop normal navigation
        this.props.show_view_iframe_link_bottomsheet(url)
    };

    get_image_from_file(ecid){
        try{
            if(ecid == null) return empty_image
            if(!ecid.startsWith('image')) return ecid
            // console.log('get_image_from_file', ecid, this.props.uploaded_data)
            var ecid_obj = this.get_cid_split(ecid)
            if(this.props.uploaded_data[ecid_obj['filetype']] == null) return this.get_default_image_or_empty_image(ecid)
            var data = this.props.uploaded_data[ecid_obj['filetype']][ecid_obj['full']]
            if(data == null) return this.get_default_image_or_empty_image(ecid);
            // console.log('get_image_from_file', ecid, data['data'])
            return data['data']
        }catch(e){
            console.log(e)
            console.log('view_groups',ecid)
            return this.get_default_image_or_empty_image(ecid)
        } 
    }

    get_default_image_or_empty_image(ecid){
        if(ecid == null) return empty_image;
        if(this.props.uploaded_data == null || this.props.uploaded_data[ecid] == null) return empty_image;
        return this.props.uploaded_data[ecid];
    }

    get_cid_split(ecid){
        var split_cid_array = ecid.split('_');
        var filetype = split_cid_array[0]
        var cid_with_storage = split_cid_array[1]
        var cid = cid_with_storage
        var storage = 'ch'
        if(cid_with_storage.includes('.')){
            var split_cid_array2 = cid_with_storage.split('.')
            cid = split_cid_array2[0]
            storage = split_cid_array2[1]
        }

        return{'filetype':filetype, 'cid':cid, 'storage':storage, 'full':ecid}
    }

    check_if_is_link = (part) => {
        const num = part.startsWith('e') ? parseInt(part.replace('e',''), 10): parseInt(part, 10);
        return !isNaN(num) && num > 1000 && part.startsWith('e') && (part.match(/e/g) || []).length == 1;
    }

    check_if_is_account_link = (part) => {
        return isNaN(part.replace('@', '')) && part.startsWith('@') && (part.match(/@/g) || []).length == 1;
    }

    reading_time_seconds(markdown, wordsPerMinute = 235) {
        const plain = removeMarkdown(markdown);
        const { time } = readingTime(plain, { wordsPerMinute });
        return Math.round(time / 1000); // `time` is in milliseconds
    }

    get_time_diff(diff){
        if(diff < 60){//less than 1 min
            var num = parseInt(diff)
            var s = num > 1 ? 's': '';
            return num+ 'sec'
        }
        else if(diff < 60*60){//less than 1 hour
            var num = Math.floor(diff/(60));
            var s = num > 1 ? 's': '';
            return num + 'min' 
        }
        else if(diff < 60*60*24){//less than 24 hours
            var num = Math.floor(diff/(60*60));
            var s = num > 1 ? 's': '';
            return num + 'hr' + s;
        }
        else if(diff < 60*60*24*7){//less than 7 days
            var num = Math.floor(diff/(60*60*24));
            var s = num > 1 ? 's': '';
            return num + 'dy' + s;
        }
        else if(diff < 60*60*24*7*53){//less than 1 year
            var num = Math.floor(diff/(60*60*24*7));
            var s = num > 1 ? 's': '';
            return num + 'wk' + s;
        }
        else {//more than a year
            var num = Math.floor(diff/(60*60*24*7*53));
            var s = num > 1 ? 's': '';
            return num + 'yr' + s;
        }
    }

}




export default ViewGroups;