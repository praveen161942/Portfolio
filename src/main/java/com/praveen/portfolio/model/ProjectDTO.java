package com.praveen.portfolio.model;

import java.util.List;

public class ProjectDTO {

    private String id;
    private String title;
    private String category;
    private String subtitle;
    private List<String> stack;
    private String overview;
    private List<String> keyFeatures;
    private String githubLink;
    private String demoLink;

    public ProjectDTO() {}

    public ProjectDTO(String id, String title, String category, String subtitle, List<String> stack,
                      String overview, List<String> keyFeatures, String githubLink, String demoLink) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.subtitle = subtitle;
        this.stack = stack;
        this.overview = overview;
        this.keyFeatures = keyFeatures;
        this.githubLink = githubLink;
        this.demoLink = demoLink;
    }

    public String getId() { return id; }
    public String getTitle() { return title; }
    public String getCategory() { return category; }
    public String getSubtitle() { return subtitle; }
    public List<String> getStack() { return stack; }
    public String getOverview() { return overview; }
    public List<String> getKeyFeatures() { return keyFeatures; }
    public String getGithubLink() { return githubLink; }
    public String getDemoLink() { return demoLink; }
}
